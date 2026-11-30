# SAATHI — A Voice That Stays. A Network That Responds.

A competition prototype demonstrating a discreet, multilingual women's safety support experience.

## Run with Docker Compose

Requirements: Docker Desktop with Docker Compose.

From this folder, run:

```bash
docker compose up --build
```

Open:
- Frontend: http://localhost:5173
- Backend health: http://localhost:8000/health

Stop:

```bash
docker compose down
```

## Demo flow

1. Choose a language.
2. Open Guardian Call and start the voice-support demonstration.
3. Try Silent Mode to use touch controls instead of speaking.
4. Try the discreet code-phrase demonstration.
5. Preview trusted-contact and consent-based location-sharing controls.
6. Use the 112 / 181 emergency access buttons.

## Prototype limitations — please read

- Emergency alerts and contact notifications are simulated in this prototype. No message is sent to a contact or emergency service.
- Location is requested only after the user presses the location-sharing control. The coordinates are displayed locally and are not transmitted.
- Voice uses browser speech capabilities where supported. Availability and language quality depend on the browser/device.
- Secret phrase detection is a user-triggered demonstration; the app does not listen continuously in the background.
- 112 and 181 buttons open the device's phone handler where supported. The prototype does not dispatch emergency services.
- No real account system, persistent contact database, smartwatch integration, or production security review is included.

SAATHI is a prototype and does not replace emergency responders, medical care, legal support, or official helplines.
