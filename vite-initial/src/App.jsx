import logo from './logo.svg';
import './App.css';

export const App = () => {
	// Моё создание нового экземпляра для даты, это единственный императивный стиль тут

	const currentDate = new Date();

	return (
		// Всё, что внутри JSX это декларативный стиль

		<div className="App">
			<header className="App-header">
				<img src={logo} className="App-logo" alt="logo" />
				<p>
					Edit <code>src/App.jsx</code> and save to reload.
				</p>
				<a
					className="App-link"
					href="https://reactjs.org"
					target="_blank"
					rel="noopener noreferrer"
				>
					Learn React
				</a>
				<p>Today is {currentDate.getFullYear()}</p>
			</header>
		</div>
	);
};
