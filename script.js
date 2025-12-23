const cells = Array.from(document.querySelectorAll('.cell'));
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');

let board = Array(9).fill(null);
let currentPlayer = 'X';
let isRunning = true;

const wins = [
	[0,1,2],[3,4,5],[6,7,8],
	[0,3,6],[1,4,7],[2,5,8],
	[0,4,8],[2,4,6]
];

function updateStatus(){
	if(!isRunning) return;
	statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin(){
	for(const combo of wins){
		const [a,b,c] = combo;
		if(board[a] && board[a] === board[b] && board[a] === board[c]){
			return {winner: board[a], combo};
		}
	}
	if(board.every(Boolean)) return {draw:true};
	return null;
}

function handleClick(e){
	const el = e.currentTarget;
	const idx = Number(el.dataset.index);
	if(!isRunning || board[idx]) return;
	board[idx] = currentPlayer;
	el.classList.add(currentPlayer.toLowerCase());
	el.textContent = currentPlayer;

	const result = checkWin();
	if(result){
		isRunning = false;
		if(result.draw){
			statusEl.textContent = "It's a draw";
		} else {
			statusEl.textContent = `Player ${result.winner} wins!`;
			result.combo.forEach(i=>cells[i].classList.add('winner'));
		}
		return;
	}

	currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
	updateStatus();
}

function resetGame(){
	board = Array(9).fill(null);
	currentPlayer = 'X';
	isRunning = true;
	cells.forEach(c=>{c.classList.remove('x','o','winner');c.textContent='';});
	statusEl.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach(c=>c.addEventListener('click', handleClick));
resetBtn.addEventListener('click', resetGame);

updateStatus();
