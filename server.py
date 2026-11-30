from flask import Flask, request, jsonify, send_from_directory
import stripe
import json
import os

app = Flask(__name__, static_folder='.')

# --- CONFIGURAZIONE ---
# La tua chiave segreta (sk_live_) è corretta per il backend
stripe.api_key = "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"

# --- ROTTE PER I FILE STATICI ---
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

# --- ROTTA PER STRIPE ---
@app.route('/create-payment-intent', methods=['POST'])
def create_payment():
    data = request.json
    try:
        intent = stripe.PaymentIntent.create(
            amount=int(data['amount'] * 100), # in centesimi
            currency=data.get('currency', 'eur'),
            automatic_payment_methods={'enabled': True},
        )
        return jsonify({'clientSecret': intent['client_secret']})
    except Exception as e:
        return jsonify(error=str(e)), 403

# --- ROTTA PER SALVARE ORDINI E ACCOUNT ---
@app.route('/salva_checkout', methods=['POST'])
def salva_checkout():
    data = request.json
    file_path = 'ordini.json'
    
    if os.path.exists(file_path):
        with open(file_path, 'r') as f:
            try:
                lista = json.load(f)
            except:
                lista = []
    else:
        lista = []
        
    lista.append(data)
    
    with open(file_path, 'w') as f:
        json.dump(lista, f, indent=4)
        
    return jsonify({"status": "ok"})

@app.route('/salva_account', methods=['POST'])
def salva_account():
    data = request.json
    file_path = 'account.json'
    
    if os.path.exists(file_path):
        with open(file_path, 'r') as f:
            try:
                lista = json.load(f)
            except:
                lista = []
    else:
        lista = []
        
    lista.append(data)
    
    with open(file_path, 'w') as f:
        json.dump(lista, f, indent=4)
        
    return jsonify({"status": "ok"})

# --- ROTTA PER WEBHOOK STRIPE ---
@app.route('/webhook', methods=['POST'])
def stripe_webhook():
    payload = request.get_data()
    sig_header = request.headers.get('Stripe-Signature')
    endpoint_secret = 'whsec_ayEqCsrhMJfFcoc2WtlTdUfmDZs0oqu8'

    try:
        event = stripe.Webhook.construct_event(payload, sig_header, endpoint_secret)
    except ValueError:
        return 'Invalid payload', 400
    except stripe.error.SignatureVerificationError:
        return 'Invalid signature', 400

    if event['type'] == 'payment_intent.succeeded':
        payment_intent = event['data']['object']
        print(f"Pagamento riuscito: {payment_intent['amount']} centesimi")
        
        with open('ordini.json', 'a') as f:
            f.write(json.dumps({"payment_intent_id": payment_intent['id'], "amount": payment_intent['amount'], "status": "success"}) + "\n")

    return jsonify(success=True), 200

import os

if __name__ == '__main__':
    # Render assegna la porta tramite la variabile d'ambiente PORT
    port = int(os.environ.get('PORT', 8080))
    app.run(host='0.0.0.0', port=port)
