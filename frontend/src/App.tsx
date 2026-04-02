import { useEffect, useState } from 'react'
import api from './services/api'

// 🎵 Tipos
type Music = {
  id: number
  title: string
  views: number
  youtube_id: string
  thumb: string
}

type Suggestion = {
  id: number
  title: string
  youtube_url: string
  status: string
}

type User = {
  id: number
  name: string
  email: string
  is_admin: boolean
}

function App() {
  // 🔐 auth
  const [token, setToken] = useState<string>(localStorage.getItem('token') || '')
  const [user, setUser] = useState<User | null>(null)

  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  // 🎵 dados
  const [musics, setMusics] = useState<Music[]>([])
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])

  // 📥 form
  const [title, setTitle] = useState<string>('')
  const [url, setUrl] = useState<string>('')

  // 🔐 LOGIN
  const handleLogin = async () => {
    try {
      const res = await api.post('/login', {
        email,
        password
      })

      localStorage.setItem('token', res.data.token)
      setToken(res.data.token)

      alert('🔥 Logado com sucesso!')
    } catch (error) {
      console.error(error)
      alert('Erro no login')
    }
  }

  // 🚪 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken('')
    setUser(null)
  }

  // 👤 usuário logado
  const fetchUser = async () => {
    try {
      const res = await api.get('/me')
      setUser(res.data)
    } catch (error) {
      console.error(error)
    }
  }

  // 🎵 músicas
  const fetchMusics = async () => {
    const res = await api.get('/musics')
    setMusics(res.data)
  }

  // 💡 sugestões
  const fetchSuggestions = async () => {
    const res = await api.get('/suggestions')
    setSuggestions(res.data)
  }

  // 📥 enviar sugestão
  const handleSubmit = async () => {
    try {
      await api.post('/suggestions', {
        title,
        youtube_url: url
      })

      setTitle('')
      setUrl('')

      fetchSuggestions()
    } catch (error) {
      console.error(error)
      alert('Erro ao enviar sugestão')
    }
  }

  // ✅ aprovar
  const approveSuggestion = async (id: number) => {
    try {
      await api.patch(`/suggestions/${id}/approve`)

      fetchSuggestions()
      fetchMusics()
    } catch (error) {
      console.error(error)
      alert('Erro ao aprovar')
    }
  }

  // 🚫 reprovar
  const rejectSuggestion = async (id: number) => {
    try {
      await api.patch(`/suggestions/${id}/reject`)

      fetchSuggestions()
    } catch (error) {
      console.error(error)
      alert('Erro ao reprovar')
    }
  }

  // 🚀 carregar dados
  useEffect(() => {
    const loadData = async () => {
      await fetchMusics()
      await fetchSuggestions()
    }
    loadData()
  }, [])

  useEffect(() => {
    if (token) {
      const loadUser = async () => {
        await fetchUser()
      }
      loadUser()
    }
  }, [token])

  // ❌ TELA DE LOGIN
  if (!token) {
    return (
      <div className="p-5 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">🔐 Login</h1>

        <input
          className="w-full p-2 border border-gray-300 rounded mb-4"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          className="w-full p-2 border border-gray-300 rounded mb-4"
          type="password"
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600" onClick={handleLogin}>
          Entrar
        </button>
      </div>
    )
  }

  // ✅ TELA LOGADA
  return (
    <div className="p-5 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">🔥 Top Músicas</h1>

      <p className="mb-4">👤 {user?.name}</p>
      <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 mb-4" onClick={handleLogout}>Logout</button>

      <hr className="mb-4" />

      {/* 📥 FORM */}
      <h2 className="text-xl font-semibold mb-4">📥 Sugerir música</h2>

      <input
        className="w-full p-2 border border-gray-300 rounded mb-4"
        placeholder="Título"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        className="w-full p-2 border border-gray-300 rounded mb-4"
        placeholder="URL do YouTube"
        value={url}
        onChange={e => setUrl(e.target.value)}
      />

      <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mb-4" onClick={handleSubmit}>
        Enviar
      </button>

      <hr className="mb-4" />

      {/* 🎵 MÚSICAS */}
      <h2 className="text-xl font-semibold mb-4">🎵 Músicas</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        {musics.map(m => (
          <div key={m.id} className="border border-gray-300 rounded p-4 shadow">
            <img src={m.thumb} alt={m.title} className="w-full h-32 object-cover rounded mb-2" />
            <p className="font-semibold">{m.title}</p>
            <p className="text-gray-600">👀 {m.views} views</p>
          </div>
        ))}
      </div>

      <hr className="mb-4" />

      {/* 💡 SUGESTÕES */}
      <h2 className="text-xl font-semibold mb-4">💡 Sugestões</h2>

      {suggestions.map(s => (
        <div key={s.id} className="border border-gray-300 rounded p-4 mb-4 shadow">
          <p className="font-semibold">{s.title}</p>
          <p className="text-blue-600"><a href={s.youtube_url} target="_blank" rel="noopener noreferrer">{s.youtube_url}</a></p>
          <p className="text-gray-600">Status: {s.status}</p>

          {user?.is_admin && s.status === 'pending' && (
            <div className="mt-2">
              <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mr-2" onClick={() => approveSuggestion(s.id)}>
                Aprovar
              </button>
              <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600" onClick={() => rejectSuggestion(s.id)}>
                Reprovar
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default App