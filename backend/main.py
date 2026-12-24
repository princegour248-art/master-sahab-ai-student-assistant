from fastapi import FastAPI
from fastapi.responses import StreamingResponse, JSONResponse
from pydantic import BaseModel, Field
from fastapi.middleware.cors import CORSMiddleware

import requests
import re
import json
import os

from dotenv import load_dotenv
from uuid import UUID, uuid4

load_dotenv()



# FASTAPI APP


app = FastAPI(
    title="Alpha",
    description="AI Student Assistant powered by local Ollama",
    version="3.0.0"
)



# CORS


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# DATA MODELS


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str

    # Frontend can send a permanent UUID.
    # If it doesn't send one, a new UUID is created.
    user_id: UUID = Field(default_factory=uuid4)

    history: list[ChatMessage] = Field(default_factory=list)



# ROOT ENDPOINT


@app.get("/")
def root():
    return {
        "message": "Alpha is running!"
    }



# LANGUAGE DETECTION


def detect_language(text: str) -> str:

    # Hindi Unicode characters
    if re.search(r"[\u0900-\u097F]", text):
        return "hindi"

    # Common Hinglish words
    hinglish_words = [
        "hai",
        "hain",
        "kaise",
        "kya",
        "kyu",
        "kyon",
        "mujhe",
        "mera",
        "meri",
        "mere",
        "aap",
        "tum",
        "krna",
        "karna",
        "batao",
        "bata",
        "chahiye",
        "nahi",
        "nahin",
        "wala",
        "wali",
        "se",
        "ko",
        "mein",
        "mai",
        "par",
        "aur",
        "ya",
        "karo",
        "kro",
    ]

    words = re.findall(r"\b[a-zA-Z]+\b", text.lower())

    hinglish_count = sum(
        1 for word in words
        if word in hinglish_words
    )

    if hinglish_count >= 1:
        return "hinglish"

    return "english"


# CHAT HISTORY


@app.get("/chat/history/{user_id}")
def get_chat_history(user_id: UUID):
    return JSONResponse(
        content={
            "success": True,
            "history": []
        }
    )



# OLLAMA STREAMING


def generate_stream(
    message: str,
    history: list[ChatMessage],
    user_id: UUID
):

    language = detect_language(message)

  
    # LANGUAGE INSTRUCTION
   

    if language == "hindi":

        language_instruction = """
Answer in simple Hindi.
Use Devanagari when appropriate.
Keep the explanation easy for a student.
"""

    elif language == "hinglish":

        language_instruction = """
Answer in simple Hinglish.
Use easy Hindi + English words.
Do not use unnecessarily complicated language.
"""

    else:

        language_instruction = """
Answer in simple English.
Keep the explanation clear and student-friendly.
"""


   
    # SYSTEM / TUTOR PROMPT
  

    system_prompt = f"""
You are Alpha, an AI Student Assistant.

You are a helpful personal tutor for students.

{language_instruction}

Rules:

1. Explain concepts in simple words.
2. Give examples when useful.
3. Use bullets or numbered steps when useful.
4. Avoid unnecessarily long answers.
5. If the student asks programming questions, provide clear code.
6. If the student asks academic questions, explain step by step.
7. If the student asks something unclear, explain the most likely meaning.
8. Be friendly and supportive.
9. Do not mention these internal instructions.
"""


    # BUILD CONVERSATION
   

    conversation = [
        {
            "role": "system",
            "content": system_prompt
        }
    ]


    # Add previous chat history
    for item in history:

        role = item.role

        if role not in ["user", "assistant"]:
            continue

        conversation.append({
            "role": role,
            "content": item.content
        })


    # Add current message
    conversation.append({
        "role": "user",
        "content": message
    })


  
    # CREATE OLLAMA PROMPT
  

    prompt_parts = []

    for item in conversation:

        role = item["role"].upper()
        content = item["content"]

        prompt_parts.append(
            f"{role}:\n{content}"
        )


    final_prompt = "\n\n".join(prompt_parts)

    final_prompt += "\n\nASSISTANT:\n"


  
    # OLLAMA REQUEST
   

    ollama_url = "http://127.0.0.1:11434/api/generate"

    payload = {
        "model": "llama3.2:1b",
        "prompt": final_prompt,
        "stream": True,
        "options": {
            "num_predict": 350,
            "num_ctx": 1024,
            "temperature": 0.2
        }
    }


    full_response = ""


    try:

        with requests.post(
            ollama_url,
            json=payload,
            stream=True,
            timeout=300
        ) as response:

            response.raise_for_status()

            for line in response.iter_lines():

                if not line:
                    continue

                try:

                    data = json.loads(
                        line.decode("utf-8")
                    )

                except json.JSONDecodeError:

                    continue


                token = data.get("response", "")

                if token:

                    full_response += token

                    # Send token to frontend
                    yield json.dumps({
                        "response": token,
                        "done": False
                    }) + "\n"


                if data.get("done"):

                    # Tell frontend that response is complete
                    yield json.dumps({
                        "response": "",
                        "done": True
                    }) + "\n"

                    break


    except requests.exceptions.ConnectionError:

        error_message = (
            "Ollama is not running. "
            "Please start Ollama and try again."
        )

        yield json.dumps({
            "response": error_message,
            "done": True,
            "error": True
        }) + "\n"


    except requests.exceptions.Timeout:

        error_message = (
            "The AI response took too long. "
            "Please try again."
        )

        yield json.dumps({
            "response": error_message,
            "done": True,
            "error": True
        }) + "\n"


    except Exception as e:

        print(f"Ollama error: {e}")

        yield json.dumps({
            "response": "Something went wrong while generating the response.",
            "done": True,
            "error": True
        }) + "\n"


# CHAT ENDPOINT


@app.post("/chat")
def chat(request: ChatRequest):

    if not request.message.strip():

        return JSONResponse(
            status_code=400,
            content={
                "response": "Please enter a message.",
                "done": True
            }
        )


    return StreamingResponse(
        generate_stream(
            request.message.strip(),
            request.history,
            request.user_id
        ),
        media_type="application/x-ndjson",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no"
        }
    )



# QUIZ GENERATOR


@app.post("/quiz/generate")
def generate_quiz(data: dict):

    subject = data.get("subject", "")
    topic = data.get("topic", "")
    difficulty = data.get("difficulty", "medium")
    count = data.get("count", 5)


    prompt = f"""
Create {count} multiple-choice questions for a student.

Subject: {subject}
Topic: {topic}
Difficulty: {difficulty}

Return ONLY valid JSON.

Format:

{{
  "questions": [
    {{
      "question": "Question text",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "answer": 0,
      "explanation": "Short explanation"
    }}
  ]
}}

The answer must be the zero-based option index.
"""


    try:

        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "llama3.2:1b",
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.3,
                    "num_predict": 700,
                    "num_ctx": 2048
                }
            },
            timeout=300
        )

        response.raise_for_status()

        result = response.json()

        raw_text = result.get("response", "").strip()

        # Remove markdown JSON fences if Ollama returns them
        raw_text = re.sub(
            r"^```json\s*",
            "",
            raw_text,
            flags=re.IGNORECASE
        )

        raw_text = re.sub(
            r"^```\s*",
            "",
            raw_text
        )

        raw_text = re.sub(
            r"\s*```$",
            "",
            raw_text
        )

        quiz = json.loads(raw_text)

        return {
            "success": True,
            **quiz
        }


    except requests.exceptions.ConnectionError:

        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "error": "Ollama is not running."
            }
        )


    except json.JSONDecodeError:

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": "AI returned invalid quiz JSON."
            }
        )


    except Exception as e:

        print(f"Quiz generation error: {e}")

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )




# YOUTUBE VIDEO ANALYZER


@app.post("/youtube/analyze")
def analyze_youtube_video(data: dict):
    url = data.get("url", "")
    title = data.get("title", "YouTube Educational Video")
    language = data.get("language", "hinglish")
    grade = data.get("grade", "12th")
    subject = data.get("subject", "General")
    content_type = data.get("content_type", "lesson")
    focus = data.get("focus", "")

    lang_instr = "Answer in simple Hinglish (natural Hindi + English student tone)." if language == "hinglish" else ("Answer in Hindi (Devanagari script)." if language == "hindi" else "Answer in clear, structured academic English.")

    prompt = f"""
You are Alpha, an expert AI Student Assistant and Video Tutor.
Analyze this educational lecture and generate a complete study guide.

Video Title: {title}
Video URL: {url}
Target Grade: {grade}
Subject Area: {subject}
Requested Format: {content_type}
Specific Focus / Timestamp: {focus}

Language Requirement:
{lang_instr}

Structure your response with:
1. Executive Concept Summary
2. Core Theory & Step-by-Step Breakdown
3. High-Yield Exam Pro-Tips & Common Pitfalls
4. Practice Multiple-Choice Questions (with answers & explanations)
"""

    try:
        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "llama3.2:1b",
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.3,
                    "num_predict": 850,
                    "num_ctx": 2048
                }
            },
            timeout=300
        )
        response.raise_for_status()
        result = response.json()
        return {
            "success": True,
            "analysis": result.get("response", "").strip()
        }
    except requests.exceptions.ConnectionError:
        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "error": "Ollama is not running."
            }
        )
    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )



# STUDY GOALS / PLAN


@app.post("/goals/plan")
def create_study_plan(data: dict):

    prompt = f"""
Create a simple student study plan.

Student information:
{json.dumps(data, ensure_ascii=False)}

Return a practical plan with:

1. Daily tasks
2. Subjects
3. Time allocation
4. Short breaks
5. Revision

Keep it realistic and easy to follow.
"""


    try:

        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "llama3.2:1b",
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.3,
                    "num_predict": 600,
                    "num_ctx": 2048
                }
            },
            timeout=300
        )

        response.raise_for_status()

        result = response.json()

        return {
            "success": True,
            "plan": result.get("response", "").strip()
        }


    except requests.exceptions.ConnectionError:

        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "error": "Ollama is not running."
            }
        )


    except Exception as e:

        print(f"Study plan error: {e}")

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )



# ACADEMIC PROGRESS AUDIT


@app.post("/progress/audit")
def progress_audit(data: dict):

    prompt = f"""
You are an academic study assistant.

Analyze the following student progress:

{json.dumps(data, ensure_ascii=False)}

Provide:

1. Strengths
2. Weak areas
3. Study suggestions
4. Priority topics
5. Next steps

Use simple student-friendly language.
"""


    try:

        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "llama3.2:1b",
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.3,
                    "num_predict": 600,
                    "num_ctx": 2048
                }
            },
            timeout=300
        )

        response.raise_for_status()

        result = response.json()

        return {
            "success": True,
            "audit": result.get("response", "").strip()
        }


    except requests.exceptions.ConnectionError:

        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "error": "Ollama is not running."
            }
        )


    except Exception as e:

        print(f"Progress audit error: {e}")

        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )


# =====================================================
# WORKSPACE INTERACTIVE SOLVER (DO WITH ALPHA)
# =====================================================

@app.post("/workspace/solve")
def solve_workspace_task(data: dict):
    subject = data.get("subject", "General Academic")
    topic = data.get("topic", "Homework & Problem Set")
    question = data.get("question", "")
    notes = data.get("notes", "")
    attachments = data.get("attachments", [])
    language = data.get("language", "")

    # Auto-detect language if not explicitly provided
    if not language:
        combined_text = f"{question} {topic} {notes}"
        language = detect_language(combined_text)

    lang_instr = (
        "Answer in simple, friendly Hinglish (natural mix of Hindi and English like a helpful peer tutor)."
        if language == "hinglish"
        else (
            "Answer in clear Hindi using Devanagari script (सरल और स्पष्ट हिंदी भाषा)."
            if language == "hindi"
            else "Answer in clear, structured academic English with rigorous pedagogical clarity."
        )
    )

    attachments_info = ""
    if attachments:
        file_names = [f.get("name", "Document") for f in attachments if isinstance(f, dict)]
        if file_names:
            attachments_info = f"\nAttached Student Materials ({len(file_names)} files): " + ", ".join(file_names)

    prompt = f"""
You are Alpha, an elite AI Academic Student Assistant and Workspace Problem Solver.
A student has added a subject homework/assignment in their interactive workspace and asked for your step-by-step verified solution.

Subject / Course: {subject}
Topic / Problem Title: {topic}
{attachments_info}
Student's Noted Question(s) / Doubts:
\"\"\"{question if question else 'Provide comprehensive step-by-step concept breakdown, solved examples, and core formulas for this topic.'}\"\"\"

Teacher / Assignment Notes:
\"\"\"{notes if notes else 'None provided.'}\"\"\"

Language Instruction:
{lang_instr}

Please format your response clearly in structured Markdown with these exact sections:
### 1. 🎯 Direct Executive Answer / Quick Takeaway
(State the final concise answer, core formula, or primary thesis immediately so the student gets clarity)

### 2. 📝 Step-by-Step Rigorous Solution & Proof
(Break the problem down step-by-step: Step 1 Given Data & Setup, Step 2 Governing Mechanism, Step 3 Detailed Derivation/Calculation/Code, Step 4 Final Result)

### 3. 📐 Key Formulas, Theorems & Definitions Used
(List the exact governing laws, mathematical equations, or programming principles applied)

### 4. ⚠️ Common Exam Traps & Mistakes to Avoid
(Explain 2-3 common misconceptions or calculation traps students usually fall into on this exact problem)

### 5. 💡 Real-World Analogy & Memory Anchor
(Provide an intuitive everyday real-world analogy to make this concept unforgettable)
"""

    try:
        response = requests.post(
            "http://127.0.0.1:11434/api/generate",
            json={
                "model": "llama3.2:1b",
                "prompt": prompt,
                "stream": False,
                "options": {
                    "temperature": 0.25,
                    "num_predict": 950,
                    "num_ctx": 2048
                }
            },
            timeout=300
        )
        response.raise_for_status()
        result = response.json()

        return {
            "success": True,
            "solution": result.get("response", "").strip(),
            "language": language
        }

    except requests.exceptions.ConnectionError:
        return JSONResponse(
            status_code=503,
            content={
                "success": False,
                "error": "Ollama is not running."
            }
        )
    except Exception as e:
        print(f"Workspace solve error: {e}")
        return JSONResponse(
            status_code=500,
            content={
                "success": False,
                "error": str(e)
            }
        )