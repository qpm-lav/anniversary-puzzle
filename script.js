document.addEventListener('DOMContentLoaded', () => {

    // --- CONFIGURATION ---
    const ROWS = 4;
    const COLS = 4;
    const PUZZLE_COUNT = 5;

    // --- CUSTOMIZE YOUR MESSAGES HERE ---
    const PUZZLE_TITLES = [
        "Notre histoire commence ici.",
        "Contigo, cada momento es un tesoro.",
        "Você é o meu porto seguro.",
        "The eyes, Chico. They never lie.",
        "Du gör min värld komplett."
    ];
    
    const INTERMEDIATE_MESSAGES = [
        "Pis deyilsen. Birinci şekil ile elaqeli, hetta eyni günde çekilmiş şekil. Favlardan <3",
        "Bomba kimisen askim. Eyni perioda aid fotolardan, hem de storyde paylaşılmış. Lav yu and believing u!",
        "Very nice esger. Novbeti old but gold-lardan. Uşaqsan burda hele nyam <3",
        "İşte benim askim bebegim hayadımmm. Bilirdim hiç zorlanmadan geleceksen buralara. Bunu da bacaracaqsan I know. Nisbeten yenilerden, her günümüzü beraber keçirdyimiz nice dönemlerden :("
    ];
    
    // --- UPDATED FINAL MESSAGE ---
    // We use <br> for line breaks to create the poem's structure.
    const FINAL_MESSAGE = "Давайте говорить друг другу комплименты —<br>" +
                          "ведь это всё любви счастливые моменты.<br><br>" +
                          "Давайте жить, во всём друг другу потакая, —<br>" +
                          "тем более что жизнь короткая такая.";
    
    // --- GAME STATE ---
    let currentPuzzleIndex = 0;
    let draggedPiece = null;
    let draggedPieceOriginalParent = null;

    // --- DOM ELEMENTS ---
    const puzzleContainer = document.getElementById('puzzle-container');
    const sourcePieces = document.getElementById('source-pieces');
    const gameTitle = document.getElementById('game-title');
    const messageModal = document.getElementById('message-modal');
    const finalModal = document.getElementById('final-modal');
    const modalMessageText = document.getElementById('modal-message-text');
    const finalMessageText = document.getElementById('final-message-text');
    const nextPuzzleBtn = document.getElementById('next-puzzle-btn');

    function startGame(index) {
        puzzleContainer.innerHTML = '';
        sourcePieces.innerHTML = '';
        gameTitle.textContent = PUZZLE_TITLES[index];

        const pieceWidth = 100;
        const pieceHeight = 100;
        const pieces = [];

        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                const slot = document.createElement('div');
                slot.classList.add('puzzle-slot');
                slot.dataset.index = i * COLS + j;
                puzzleContainer.appendChild(slot);

                const piece = document.createElement('div');
                piece.classList.add('puzzle-piece');
                piece.draggable = true;
                piece.style.backgroundImage = `url('images/photo${index + 1}.jpg')`;
                piece.style.backgroundPosition = `-${j * pieceWidth}px -${i * pieceHeight}px`;
                piece.dataset.index = i * COLS + j;
                pieces.push(piece);
            }
        }
        
        pieces.sort(() => Math.random() - 0.5);
        pieces.forEach(p => sourcePieces.appendChild(p));

        addEventListeners();
    }
    
    function handleDrop(e) {
        e.preventDefault();
        if (!draggedPiece) return;

        let dropTarget = e.target;
        if (dropTarget.classList.contains('puzzle-piece')) {
            dropTarget = dropTarget.parentElement;
        }

        const isSlot = dropTarget.classList.contains('puzzle-slot');
        const isSource = dropTarget.id === 'source-pieces';
        
        if (isSlot || isSource) {
            const pieceInTarget = dropTarget.querySelector('.puzzle-piece');
            
            if (pieceInTarget) {
                draggedPieceOriginalParent.appendChild(pieceInTarget);
                dropTarget.appendChild(draggedPiece);
            } else {
                dropTarget.appendChild(draggedPiece);
            }
            
            checkWin();
        }
    }

    function addEventListeners() {
        const pieces = document.querySelectorAll('.puzzle-piece');
        const slots = document.querySelectorAll('.puzzle-slot');

        pieces.forEach(piece => {
            piece.addEventListener('dragstart', (e) => {
                draggedPiece = e.target;
                draggedPieceOriginalParent = e.target.parentElement;
            });
        });
        
        const dropZones = [...slots, sourcePieces];
        dropZones.forEach(zone => {
            zone.addEventListener('dragover', (e) => {
                e.preventDefault();
            });
            zone.addEventListener('drop', handleDrop);
        });
    }

    function checkWin() {
        const slots = document.querySelectorAll('.puzzle-slot');
        let isWin = true;
        for (let i = 0; i < slots.length; i++) {
            const piece = slots[i].querySelector('.puzzle-piece');
            if (!piece || piece.dataset.index != i) {
                isWin = false;
                break;
            }
        }

        if (isWin) {
            setTimeout(handleWin, 300);
        }
    }

    function handleWin() {
        if (currentPuzzleIndex < PUZZLE_COUNT - 1) {
            modalMessageText.textContent = INTERMEDIATE_MESSAGES[currentPuzzleIndex];
            messageModal.classList.add('visible');
        } else {
            // --- IMPORTANT CHANGE HERE ---
            // Use .innerHTML to render the <br> tags from the poem string
            finalMessageText.innerHTML = FINAL_MESSAGE;
            finalModal.classList.add('visible');
        }
    }

    nextPuzzleBtn.addEventListener('click', () => {
        currentPuzzleIndex++;
        messageModal.classList.remove('visible');
        startGame(currentPuzzleIndex);
    });

    startGame(currentPuzzleIndex);
});