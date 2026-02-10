// read player names from query params (player1 -> X, player2 -> O)
const params = new URLSearchParams(window.location.search);
const playerX = params.get('player1') || 'X';
const playerO = params.get('player2') || 'O';
let boxes = document.querySelectorAll(".box");

// Alternate starting player between games
let lastStartingPlayer = localStorage.getItem('lastStartingPlayer');
let turnO = lastStartingPlayer === 'X' ? true : false;
localStorage.setItem('lastStartingPlayer', turnO ? 'O' : 'X');
let gameOver = false;
const winpatterns = [
    [0 , 1 , 2],
    [0 , 3 , 6],
    [0 , 4 , 8],
    [1 , 4 , 7],
    [2 , 5 , 8],
    [2 , 4 , 6],
    [3 , 4 , 5],
    [6 , 7 , 8],
];

boxes.forEach((box) => {
    box.addEventListener("click" , () => {
        if (gameOver) return;
        if (turnO) {
            box.innerHTML = "O";
            turnO = false;
        } else {
            box.innerHTML = "X";
            turnO = true;
        }
        box.disabled = true;

        checkwinner();
    });
});

const checkwinner = () => {
    for (const pattern of winpatterns) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val == pos2val && pos2val == pos3val) {
                // if(gameOver = true && turnO == true){
                //     turnO = false;
                // }
                // else{
                //     turnO = true;
                // }
                const winnerName = pos1val === 'X' ? playerX : playerO;
                boxes.forEach(b => b.disabled = true);
                gameOver = true;

                setTimeout(() => {
                    const urlParams = new URLSearchParams();
                    urlParams.set('winner', winnerName);
                    urlParams.set('symbol', pos1val);
                    urlParams.set('player1', playerX);
                    urlParams.set('player2', playerO);
                    window.location.href = `winner.html?${urlParams.toString()}`;
                }, 1500);

                return;
            }
        }
    }

    // Check for tie - all boxes filled without a winner
    let isTie = true;
    for (let box of boxes) {
        if (box.innerText === "") {
            isTie = false;
            break;
        }
    }

    if (isTie) {
        boxes.forEach(b => b.disabled = true);
        gameOver = true;

        setTimeout(() => {
            const urlParams = new URLSearchParams();
            urlParams.set('tie', 'true');
            urlParams.set('player1', playerX);
            urlParams.set('player2', playerO);
            window.location.href = `winner.html?${urlParams.toString()}`;
        }, 1500);
    }
}