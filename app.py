from flask import Flask, request, jsonify, send_from_directory

app = Flask(__name__, static_folder='.', static_url_path='')

@app.route('/')
def index():
    return app.send_static_file('index.html')

@app.route('/search')
def search():
    query = request.args.get('q', '')
    return f"Search results for: {query} (Backend simulated)"

@app.route('/subscribe', methods=['POST'])
def subscribe():
    return "Subscription successful! (Backend simulated)"

if __name__ == '__main__':
    app.run(debug=True, port=5000)
