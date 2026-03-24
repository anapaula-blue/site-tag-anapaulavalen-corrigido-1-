:root {
  --bg: #f4f7fb;
  --text: #14213d;
  --muted: #4b5563;
  --primary: #173b77;
  --primary-hover: #112c59;
  --card: #ffffff;
  --border: #dbe4f0;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: Arial, Helvetica, sans-serif;
  background: linear-gradient(180deg, #f7f9fc 0%, #edf3fa 100%);
  color: var(--text);
}

.page {
  min-height: 100vh;
  padding: 56px 20px 80px;
}

.hero {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  padding: 56px 24px;
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--border);
  border-radius: 24px;
  backdrop-filter: blur(8px);
  box-shadow: 0 10px 30px rgba(23, 59, 119, 0.08);
}

.eyebrow {
  display: inline-block;
  margin-bottom: 18px;
  font-size: 14px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--primary);
  font-weight: 700;
}

h1 {
  margin: 0;
  font-size: clamp(36px, 5vw, 64px);
  line-height: 1.05;
}

.lead {
  max-width: 720px;
  margin: 20px auto 0;
  font-size: 18px;
  line-height: 1.7;
  color: var(--muted);
}

.actions {
  margin-top: 30px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: center;
}

.button {
  display: inline-block;
  padding: 14px 22px;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 700;
  transition: 0.2s ease;
}

.button.primary {
  background: var(--primary);
  color: white;
}

.button.primary:hover {
  background: var(--primary-hover);
}

.button.secondary {
  border: 1px solid var(--border);
  background: white;
  color: var(--text);
}

.card-grid {
  max-width: 1100px;
  margin: 28px auto 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 10px 24px rgba(20, 33, 61, 0.05);
}

.card h2 {
  margin-top: 0;
  margin-bottom: 12px;
  font-size: 22px;
}

.card p {
  margin: 0;
  color: var(--muted);
  line-height: 1.7;
}

@media (max-width: 900px) {
  .card-grid {
    grid-template-columns: 1fr;
  }
}
