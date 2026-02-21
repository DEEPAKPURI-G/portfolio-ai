RESUME_DATA = {
    "name": "Deepak Puri",
    "skills": [
        "C", "C++", "HTML", "CSS", "JavaScript",
        "MySQL", "PHP", "Python",
        "React.js", "Tailwind CSS", "Flask",
        "SQLite", "Docker", "Git/GitHub",
        "VS Code", "XAMPP"
    ],
    "ai_tools": [
        "ChatGPT", "Cursor AI", "Base 44"
    ],
    "projects": [
        "React Weather App",
        "Flask Todo App",
        "Calories Burnt Prediction"
    ],
    "experience": "I am a full stack developer with experience in web development, machine learning projects, and containerized applications using Docker."
}

def generate_reply(user_message: str):
    user_message = user_message.lower()

    if any(word in user_message for word in ["skill", "technology", "tech stack", "language"]):
        return f"My technical skills include: {', '.join(RESUME_DATA['skills'])}."

    elif any(word in user_message for word in ["ai", "prompt", "chatgpt"]):
        return f"I have worked with AI tools like: {', '.join(RESUME_DATA['ai_tools'])}."

    elif any(word in user_message for word in ["project", "build"]):
        return f"My major projects are: {', '.join(RESUME_DATA['projects'])}."

    elif any(word in user_message for word in ["experience", "background"]):
        return RESUME_DATA["experience"]

    elif "name" in user_message:
        return f"My name is {RESUME_DATA['name']}."

    else:
        return "Please ask about my skills, AI tools, or projects."