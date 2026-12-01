import { useEffect, useState } from 'react';

export default function App() {
	// let count: number = 0;

	// const increment = () => {
	// 	count++;

	// 	console.log('Count incremented: ', count);
	// };

	// return (
	// 	<div className="p-4">
	// 		<h2>Contador roto: {count}</h2>
	// 		<button className="btn btn-primary" onClick={increment}>
	// 			Sumar 1
	// 		</button>
	// 	</div>
	// );

	/* [valorActual, funciónParaActualizar] = useState<Tipo>(valorInicial) */
	// const [count, setCount] = useState<number>(0);

	// const increment = () => {
	// 	setCount(count + 1);
	// };

	// return (
	// 	<div className="p-4">
	// 		<h2>Contador con Hook: {count}</h2>
	// 		<button className="btn btn-primary" onClick={increment}>
	// 			Sumar 1
	// 		</button>
	// 	</div>
	// );

	// const [count, setCount] = useState<number>(0);

	// useEffect(() => {
	// 	document.title = `Has pulsado ${count} veces`;
	// }, [count]);

	// return (
	// 	<div className="p-4">
	// 		<h2>Contador: {count}</h2>
	// 		<button
	// 			className="btn btn-primary"
	// 			onClick={() => setCount(count + 1)}>
	// 			Sumar 1
	// 		</button>
	// 	</div>
	// );

	// const [name, setName] = useState<string>('');
	// const [isVisible, setIsVisible] = useState<boolean>(true);

	// const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
	// 	setName(e.target.value);
	// };

	// return (
	// 	<div className="p-4">
	// 		<input
	// 			type="text"
	// 			className="form-control mb-2"
	// 			placeholder="Escribe tu nombre"
	// 			value={name}
	// 			onChange={handleInputChange}
	// 		/>
	// 		<button
	// 			className="btn btn-secondary mb-3"
	// 			onClick={() => setIsVisible(!isVisible)}>
	// 			{isVisible ? 'Ocultar saludo' : 'Mostrar saludo'}
	// 		</button>

	// 		<h4>
	// 			{isVisible && name
	// 				? `¡Hola, ${name}!`
	// 				: 'No se ha ingresado un nombre.'}
	// 		</h4>
	// 	</div>
	// );

	// const [isTurnedOn, setIsTurnedOn] = useState<boolean>(false);

	// useEffect(() => {
	// 	console.log(
	// 		`La bombilla está ${isTurnedOn ? 'encendida' : 'apagada'}.`,
	// 	);
	// }, [isTurnedOn]);

	// const toggleLight = () => {
	// 	setIsTurnedOn(!isTurnedOn);
	// };

	// return (
	// 	<div
	// 		className={`p-5 text-center ${isTurnedOn ? 'bg-warning' : 'bg-dark text-white'}`}>
	// 		<h2>La bombilla está {isTurnedOn ? 'encendida' : 'apagada'}.</h2>
	// 		<button className="btn btn-primary mt-3" onClick={toggleLight}>
	// 			{isTurnedOn ? 'Apagar' : 'Encender'}
	// 		</button>
	// 	</div>
	// );

	// const [size, setSize] = useState<string>('M');

	// useEffect(() => {
	// 	console.log(`El tamaño seleccionado es: ${size}`);
	// }, [size]);

	// return (
	// 	<div className="p-4 text-center">
	// 		<h3>Selecciona tu talla</h3>
	// 		<h1 className="display-4 text-primary my-3">{size}</h1>

	// 		<div className="btn-group">
	// 			<button
	// 				className={`btn ${size === 'S' ? 'btn-primary' : 'btn-outline-primary'}`}
	// 				onClick={() => setSize('S')}>
	// 				S
	// 			</button>
	// 			<button
	// 				className={`btn ${size === 'M' ? 'btn-primary' : 'btn-outline-primary'}`}
	// 				onClick={() => setSize('M')}>
	// 				M
	// 			</button>
	// 			<button
	// 				className={`btn ${size === 'L' ? 'btn-primary' : 'btn-outline-primary'}`}
	// 				onClick={() => setSize('L')}>
	// 				L
	// 			</button>
	// 		</div>
	// 	</div>
	// );

	// const [volume, setVolume] = useState<number>(50);

	// useEffect(() => {
	// 	document.title = `Volumen: ${volume}`;
	// }, [volume]);

	// const increaseVolume = () => {
	// 	setVolume(Math.min(100, volume + 10));
	// };

	// const decreaseVolume = () => {
	// 	setVolume(Math.max(0, volume - 10));
	// };

	// return (
	// 	<div className="p-4 text-center">
	// 		<h3>Control de Volumen</h3>
	// 		<h1 className="display-4 text-primary my-3">{volume}</h1>

	// 		<div className="progress mb-3 mx-auto" style={{ width: '300px' }}>
	// 			<div
	// 				className={`progress-bar ${volume > 80 ? 'bg-danger' : volume > 50 ? 'bg-warning' : 'bg-success'}`}
	// 				style={{ width: `${volume}%` }}></div>
	// 		</div>

	// 		<div className="btn-group">
	// 			<button
	// 				className="btn btn-outline-secondary"
	// 				onClick={decreaseVolume}
	// 				disabled={volume === 0}>
	// 				-
	// 			</button>
	// 			<button
	// 				className="btn btn-outline-secondary"
	// 				onClick={increaseVolume}
	// 				disabled={volume === 100}>
	// 				+
	// 			</button>
	// 		</div>
	// 	</div>
	// );

	// HOOK CRONOMETRO
	const [seconds, setSeconds] = useState<number>(0);

	const [isRunning, setIsRunning] = useState<boolean>(false);

	useEffect(() => {
		if (!isRunning) return;

		const intervalId = setInterval(() => {
			setSeconds((prevSeconds) => prevSeconds + 1);
		}, 1000);

		return () => clearInterval(intervalId);
	}, [isRunning]);

	return (
		<div className="p-4 text-center">
			<h3>Temporizador</h3>
			<h1 className="display-3 my-3">{seconds}</h1>

			<div className="btn-group">
				<button
					className={`btn ${isRunning ? 'btn-warning' : 'btn-success'}`}
					onClick={() => setIsRunning(!isRunning)}
				>
					{isRunning ? 'Pausar' : 'Iniciar'}
				</button>

				<button
					className="btn btn-danger"
					onClick={() => {
						setIsRunning(false);
						setSeconds(0);
					}}
				>
					Reiniciar
				</button>
			</div>
		</div>
	);
}
