# SAATHI - A Voice That Stays. A Network That Responds.

A multilingual women's safety support prototype.

## Run the project

Requirements: Docker Desktop with Docker Compose.

Run:

    docker compose up --build

Open:
- Frontend: http://localhost:5173
- Backend health: http://localhost:8000/health

Stop:

    docker compose down

## Demo features

1. Language selection.
2. Guardian Call voice-support demonstration.
3. Silent Mode.
4. Discreet code-phrase demonstration.
5. Trusted-contact and location-sharing controls.
6. Emergency access buttons for 112 and 181.

## Prototype limitations

- Emergency alerts and contact notifications are simulated. No message is actually sent.
- Location coordinates are displayed locally and are not transmitted.
- Voice availability depends on browser and device support.
- Secret phrase detection is user-triggered, not continuous background listening.
- Emergency buttons open the device's phone handler where supported. No emergency service is dispatched.
- This prototype does not include a real account system or persistent contact database.

SAATHI does not replace emergency responders, medical care, legal support, or official helplines.