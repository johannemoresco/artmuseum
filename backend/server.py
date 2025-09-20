from flask import Flask, jsonify
# used to have backend and frontend communicate 
from flask_cors import CORS
# CORS - Cross Origin Resource Sharing
from openai import OpenAI 
import json 

# creates a Flask application 
flask_app = Flask(__name__)
# CHANGED THIS REMOVE THE TRAILING SLASH
CORS(flask_app, origins="http://localhost:3000")

client = OpenAI(
    api_key = ""
)

with open('artwork1.json', 'r', encoding='utf-8') as file:
    data = json.load(file)
    
lst = []
for artwork in data:
    if artwork.get("Classification") == "Design":
        if artwork.get("ImageURL") != None:
            d = {}
            d["title"] = artwork.get("Title")
            d["artist"] = artwork.get("Artist")
            d["ImageURL"] = artwork.get("ImageURL")
            lst.append(d)
print(f"Loaded {len(lst)} artworks")
            
def askGPT(art):
    title = art["title"]
    artist = art["artist"]
    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[{
            "role": "user",
            "content": [
                {
                    "type": "text", 
                    "text": f"I'm a visually impaired person. First mention the '{title}' and '{artist}' of this artwork, then access this image url and describe this painting's contents so that I can easily understand."
                },
                {
                    "type": "image_url",
                    "image_url": {"url": art["ImageURL"]},
                },
            ],
        }],
    )
    return (response.choices[0].message.content)

# preload all of the descriptions that chatgpt gives for our artworks
for artwork in lst:
    artwork['description'] = askGPT(artwork)
    print(f"Gathered description for {artwork}")
    
@flask_app.route("/descriptions", methods=["GET"])
def get_artworks():
    # !!!! CHANGED THIS
    return jsonify(lst)

from flask import request
@flask_app.route("/chat", methods=["POST"])

def chat():
    data = request.json
    user_msg = data.get("message", "")
    
    response = client.chat.completions.create(
        model="gpt-4.1-mini",
        messages=[
            {"role": "system", "content": "You are an expert in art history and art analysis. I will ask you a lot of questions regarding art and share your response in a very professional way." },
            {"role": "user", "content": user_msg }
        ]
    )
    reply = response.choices[0].message.content 
    return jsonify({"reply": reply})

if __name__ == "__main__":
    flask_app.run(port=5000)    






























# # stuff below added for the chatgpt chatting
# # we need to import request so we can access the incoming data from the messages the user sends 

# from flask import request
# # this creates a POST endpoint at the url /chat 
# # when our frontend sends a POST request to the http:..../chat, this function runs 
# @flask_app.route("/chat", methods=["POST"])

# def chat():
#     # this gets the JSON sent 
#     data = request.json
#     # this grabs the message field from that JSON, the "" tells us that if theres no message it defaults to empty string
#     user_msg = data.get("message", "")

# # typical stuff 
#     response = client.chat.completions.create(
#         model="gpt-4.1-mini",
#         messages=[
#             {"role": "system", "content": "You are ArtGPT, a friendly and knowledgeable art museum guide."},
#             {"role": "user", "content": user_msg}
#         ]
#     )
#     # we grab the reply from chatgpt
#     reply = response.choices[0].message.content
#     # we turn it into a JSON and make sure the structure matches what our React frontend expects
#     return jsonify({"reply": reply})


# if __name__ == "__main__":
#     flask_app.run(port=5000)