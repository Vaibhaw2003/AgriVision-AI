# 🌱 AgriVision AI

**AI-Powered Crop Disease Detection & Crop Health Monitoring Platform**

AgriVision AI is an intelligent agriculture support platform designed to help farmers identify potential crop diseases from plant-leaf images and access practical crop-health guidance. It uses Google's Gemini multimodal API to analyze images, while a Node.js backend manages authentication, farms, scan history, feedback, and application data stored in MongoDB.

> **Disclaimer:** AI-generated crop-health results are preliminary assessments, not definitive diagnoses. Farmers should verify important decisions with qualified agricultural experts and follow local product labels and regulations.

---

## ✨ Features

- 🔐 User registration and login with JWT authentication
- 👨‍🌾 Farmer profile and farm management
- 🌿 Crop and farm records
- 📷 Plant/leaf image upload and AI analysis with Google Gemini
- 🧪 Disease prediction, confidence/likelihood score, symptoms and possible causes
- 🛡️ Prevention and treatment guidance, including organic options where appropriate
- 📚 Scan history and historical comparison
- 💬 Feedback on AI predictions
- 📊 Farmer and administrator dashboards
- 🌦️ Optional weather integration and contextual risk indicators
- 🌐 Multilingual response support (depending on implementation)
- 🧰 REST API architecture

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Tailwind CSS (planned/optional) |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| AI image analysis | Google Gemini API (Google GenAI SDK) |
| Authentication | JWT, bcryptjs |
| Image upload | Multer |
| Image storage | Local storage for development / Cloudinary (optional) |
| Validation | Zod (recommended) |
| Security | Helmet, CORS, Express Rate Limit |
| Weather | External weather API (optional) |

## 🏗️ Architecture

```mermaid
flowchart TD
    A[Farmer / Admin] --> B[React Frontend]
    B --> C[Node.js + Express REST API]
    C --> D[(MongoDB)]
    C --> E[Gemini AI Service]
    E --> F[Plant Image Analysis]
    F --> E
    E --> C
    C --> G[Optional Weather API]
```

## 📁 Suggested Project Structure

```text
AgriVision-AI/
├── frontend/                       # React application
└── backend/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── services/
    │   ├── validators/
    │   ├── utils/
    │   ├── app.js
    │   └── server.js
    ├── uploads/                    # Local development uploads, if used
    ├── .env.example
    ├── .gitignore
    └── package.json
```

> The exact structure may change as implementation progresses.

## 🚀 Getting Started

### Prerequisites

Install the following:

- [Node.js](https://nodejs.org/) (LTS recommended)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) or MongoDB Atlas
- Git
- A Google Gemini API key from [Google AI Studio](https://aistudio.google.com/)

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/AgriVision-AI.git
cd AgriVision-AI
```

### 2. Set up the backend

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside `backend/` using `.env.example` as a template:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/agrivision_ai

JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d

GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model

CLIENT_URL=http://localhost:5173

# Optional Cloudinary configuration
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Optional weather API key
WEATHER_API_KEY=
```

**Never commit your `.env` file or API keys to GitHub.** Use a currently supported Gemini model that accepts image input, and confirm model availability in the official documentation.

### 4. Start MongoDB

If using local MongoDB, ensure the MongoDB service is running.

The default local connection string is:

```text
mongodb://127.0.0.1:27017/agrivision_ai
```

If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

### 5. Run the backend

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

The API should be available at:

```text
http://localhost:5000
```

If your implementation uses a health endpoint, test it at:

```text
http://localhost:5000/api/health
```

## 🔌 API Endpoints

> These are planned API routes. Actual routes may vary depending on the implementation.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register an account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get authenticated profile |
| PUT | `/api/auth/profile` | Update profile |

### Farms

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/farms` | Create farm |
| GET | `/api/farms` | List user's farms |
| GET | `/api/farms/:id` | Get farm details |
| PUT | `/api/farms/:id` | Update farm |
| DELETE | `/api/farms/:id` | Delete farm |

### Crop Scans

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/scans/predict` | Upload image and request AI analysis |
| GET | `/api/scans/history` | List scan history |
| GET | `/api/scans/:id` | Get scan details |
| DELETE | `/api/scans/:id` | Delete a scan |
| GET | `/api/scans/compare/:id1/:id2` | Compare two scans (if implemented) |

### Dashboard

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/dashboard/user` | Farmer dashboard data |
| GET | `/api/dashboard/admin` | Admin analytics |

### Advisory and Feedback

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/advisories` | Retrieve advisory information |
| POST | `/api/feedback` | Submit scan feedback |
| GET | `/api/feedback/my` | Retrieve user's feedback |

### Weather (Optional)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/weather` | Retrieve weather and contextual indicators |

## 🧠 Gemini Image Analysis Flow

1. The authenticated user uploads a plant image.
2. The Express API validates the file and farm ownership.
3. The backend sends the image and analysis instructions to Gemini.
4. Gemini returns a structured response.
5. The backend validates the response and stores the scan record.
6. The frontend displays the assessment and guidance.

The Gemini API key must remain on the server and must never be sent to the frontend.

## 🗃️ Data Models

The application may include the following MongoDB collections:

- **Users:** Account details, password hash, role and language preference
- **Farms:** Owner, location, area, soil, irrigation and crops
- **Scans:** Image reference, crop, AI assessment, symptoms, guidance and timestamp
- **Feedback:** User feedback linked to a scan
- **Advisories:** Curated or generated advisory content

## 🧪 Testing

Use Postman or another API client to test:

- Registration and login
- Authentication and protected routes
- Farm CRUD operations
- Image upload validation
- Gemini analysis
- Scan history and scan ownership
- Feedback submission
- Dashboard aggregation
- Invalid tokens and unauthorized requests
- Gemini/API failures and rate limits
- MongoDB connection errors

## 🔒 Security Notes

- Store secrets in environment variables.
- Hash passwords with bcrypt.
- Protect private routes with JWT.
- Validate request bodies and query parameters.
- Restrict image file types and file sizes.
- Apply rate limits to authentication and AI analysis endpoints.
- Check ownership before accessing or modifying farms and scans.
- Avoid exposing internal error messages or secrets.
- Treat AI output as untrusted and validate its structure.
- Do not present AI predictions as guaranteed diagnoses.

## 📈 Evaluation (Academic Project)

The project can be evaluated using:

- **Functional testing:** Authentication, farm management, scans, history and feedback
- **API performance:** Response time, throughput and error rate
- **Usability:** Task completion and user feedback
- **AI assessment:** Expert-reviewed sample cases, consistency and limitations
- **Security:** Authorization, validation, rate limiting and upload handling

Because Gemini is a general-purpose multimodal model, report evaluation results based on a documented test dataset and methodology rather than assuming model accuracy.

## 🗺️ Future Enhancements

- Regional languages and voice-based assistance
- Weather-based risk notifications
- Expert/agronomist consultation
- Offline-friendly progressive web app
- Crop-specific seasonal advisory
- Model comparison with a custom trained CNN or transfer-learning model
- Notifications and reminders
- Mobile application

## 👨‍💻 Developer

**AgriVision AI** — MCA Final-Year Project

Developed as an AI-assisted agriculture decision-support platform using web technologies and multimodal AI.

## 📄 License

Choose and add an appropriate license before publicly distributing this repository.

---

🌱 **AgriVision AI — Smarter crop-health insights for better farming decisions.**
