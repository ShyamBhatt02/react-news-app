import News from './components/News';

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <div className="brand">
          <span className="brand__dot" />
          <h1>News Pulse</h1>
        </div>
        <p className="tagline">Top headlines updated live from around the world.</p>
      </header>
      <main className="content">
        <News />
      </main>
      <footer className="footer">
        <p>Powered by NewsAPI</p>
      </footer>
    </div>
  );
}

export default App;
