import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const features = [
  'Публичный GitHub URL',
  'React + Vite структура',
  'Без приватных токенов',
]

function App() {
  return (
    <main className="page">
      <section className="hero">
        <div className="badge">Lork import fixture</div>
        <h1>Тестовый React проект для импорта из GitHub</h1>
        <p>
          Этот репозиторий специально сделан маленьким и публичным, чтобы проверить сценарий
          импорта проекта в Lork по ссылке на GitHub.
        </p>
        <div className="actions">
          <a href="https://lork.dev/admin/github-import-test">Открыть импорт</a>
          <span>Vite build ready</span>
        </div>
      </section>

      <section className="checks" aria-label="Что проверяем">
        {features.map(feature => (
          <article key={feature}>
            <strong>{feature}</strong>
            <p>Подходит для быстрой smoke-проверки backend и frontend импорта.</p>
          </article>
        ))}
      </section>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
