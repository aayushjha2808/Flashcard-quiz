/**
 * CodeAlpha Flashcard Quiz App - Main Application Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // App State
    let currentDecks = [];
    let activeDeckId = '';
    let currentCardIndex = 0;
    let isFlipped = false;
    let isEditingCardId = null;
    let studyStats = { mastered: 0, review: 0 };

    // DOM Elements
    const deckSelect = document.getElementById('deckSelect');
    const totalCardsCount = document.getElementById('totalCardsCount');
    const masteredCardsCount = document.getElementById('masteredCardsCount');
    const progressBarFill = document.getElementById('progressBarFill');

    const flashcard = document.getElementById('flashcard');
    const cardCategoryBadge = document.getElementById('cardCategoryBadge');
    const cardDiffBadge = document.getElementById('cardDiffBadge');
    const currentCardNum = document.getElementById('currentCardNum');
    const totalCardsNum = document.getElementById('totalCardsNum');
    const cardQuestionText = document.getElementById('cardQuestionText');
    const cardAnswerText = document.getElementById('cardAnswerText');
    const cardBookmarkBtn = document.getElementById('cardBookmarkBtn');

    const prevCardBtn = document.getElementById('prevCardBtn');
    const nextCardBtn = document.getElementById('nextCardBtn');
    const flipCardBtn = document.getElementById('flipCardBtn');
    const shuffleBtn = document.getElementById('shuffleBtn');
    const resetDeckBtn = document.getElementById('resetDeckBtn');

    const emptyState = document.getElementById('emptyState');
    const cardSection = document.getElementById('cardSection');

    // Modals & Forms
    const cardModalOverlay = document.getElementById('cardModalOverlay');
    const cardModalTitle = document.getElementById('cardModalTitle');
    const cardForm = document.getElementById('cardForm');
    const cardQuestionInput = document.getElementById('cardQuestionInput');
    const cardAnswerInput = document.getElementById('cardAnswerInput');
    const cardCategoryInput = document.getElementById('cardCategoryInput');
    const cardDifficultyInput = document.getElementById('cardDifficultyInput');
    
    const addCardHeaderBtn = document.getElementById('addCardHeaderBtn');
    const editCardBtn = document.getElementById('editCardBtn');
    const deleteCardBtn = document.getElementById('deleteCardBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');

    const newDeckBtn = document.getElementById('newDeckBtn');
    const exportBtn = document.getElementById('exportBtn');
    const importFileInput = document.getElementById('importFileInput');
    const importBtn = document.getElementById('importBtn');

    // Assessment buttons
    const markMasteredBtn = document.getElementById('markMasteredBtn');
    const markReviewBtn = document.getElementById('markReviewBtn');

    // Summary Modal
    const summaryModalOverlay = document.getElementById('summaryModalOverlay');
    const summaryScoreText = document.getElementById('summaryScoreText');
    const summaryRestartBtn = document.getElementById('summaryRestartBtn');
    const summaryCloseBtn = document.getElementById('summaryCloseBtn');

    // Initialize App
    initApp();

    function initApp() {
        currentDecks = FlashcardStorage.getDecks();
        activeDeckId = FlashcardStorage.getActiveDeckId();

        // Fallback if active deck ID is missing
        if (!currentDecks.some(d => d.id === activeDeckId)) {
            activeDeckId = currentDecks[0]?.id || '';
        }

        renderDeckDropdown();
        loadActiveDeck();
        setupEventListeners();
    }

    /**
     * Populate Deck Dropdown select
     */
    function renderDeckDropdown() {
        deckSelect.innerHTML = '';
        currentDecks.forEach(deck => {
            const opt = document.createElement('option');
            opt.value = deck.id;
            opt.textContent = `${deck.icon || '📁'} ${deck.title} (${deck.cards.length})`;
            if (deck.id === activeDeckId) opt.selected = true;
            deckSelect.appendChild(opt);
        });
    }

    /**
     * Load current active deck & reset index
     */
    function loadActiveDeck() {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length === 0) {
            emptyState.style.display = 'block';
            cardSection.style.display = 'none';
            totalCardsCount.textContent = '0';
            masteredCardsCount.textContent = '0';
            progressBarFill.style.width = '0%';
            return;
        }

        emptyState.style.display = 'none';
        cardSection.style.display = 'flex';
        currentCardIndex = 0;
        isFlipped = false;
        flashcard.classList.remove('is-flipped');

        updateDeckStats();
        renderCurrentCard();
    }

    /**
     * Get active deck object
     */
    function getActiveDeck() {
        return currentDecks.find(d => d.id === activeDeckId);
    }

    /**
     * Update header counters & progress bar
     */
    function updateDeckStats() {
        const deck = getActiveDeck();
        if (!deck) return;

        const total = deck.cards.length;
        const mastered = deck.cards.filter(c => c.mastered).length;

        totalCardsCount.textContent = total;
        masteredCardsCount.textContent = mastered;

        const pct = total > 0 ? (mastered / total) * 100 : 0;
        progressBarFill.style.width = `${pct}%`;
    }

    /**
     * Render the active flashcard on screen
     */
    function renderCurrentCard() {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length === 0) return;

        // Ensure index bounds
        if (currentCardIndex < 0) currentCardIndex = 0;
        if (currentCardIndex >= deck.cards.length) currentCardIndex = deck.cards.length - 1;

        const card = deck.cards[currentCardIndex];

        // Reset flip state
        isFlipped = false;
        flashcard.classList.remove('is-flipped');

        // Card Badges
        cardCategoryBadge.textContent = card.category || deck.category || 'General';
        cardDiffBadge.textContent = card.difficulty || 'Medium';
        cardDiffBadge.className = `badge badge-diff-${(card.difficulty || 'medium').toLowerCase()}`;

        // Bookmark icon
        cardBookmarkBtn.innerHTML = card.bookmarked ? '⭐' : '☆';

        // Content
        cardQuestionText.textContent = card.question;
        cardAnswerText.textContent = card.answer;

        // Navigation numbers
        currentCardNum.textContent = currentCardIndex + 1;
        totalCardsNum.textContent = deck.cards.length;

        // Button States
        prevCardBtn.disabled = currentCardIndex === 0;
        nextCardBtn.disabled = currentCardIndex === deck.cards.length - 1;
    }

    /**
     * Card Flip Action
     */
    function flipCard() {
        isFlipped = !isFlipped;
        flashcard.classList.toggle('is-flipped', isFlipped);
    }

    /**
     * Navigation
     */
    function goToNextCard() {
        const deck = getActiveDeck();
        if (!deck) return;

        if (currentCardIndex < deck.cards.length - 1) {
            currentCardIndex++;
            renderCurrentCard();
        } else {
            // Reached end of deck in study session
            showSummaryModal();
        }
    }

    function goToPrevCard() {
        if (currentCardIndex > 0) {
            currentCardIndex--;
            renderCurrentCard();
        }
    }

    /**
     * Shuffle Deck
     */
    function shuffleDeck() {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length <= 1) return;

        // Fisher-Yates Shuffle
        for (let i = deck.cards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck.cards[i], deck.cards[j]] = [deck.cards[j], deck.cards[i]];
        }

        FlashcardStorage.saveDecks(currentDecks);
        currentCardIndex = 0;
        renderCurrentCard();
    }

    /**
     * Reset Deck Progress
     */
    function resetDeck() {
        if (confirm('Reset study progress for this deck?')) {
            FlashcardStorage.resetDeckProgress(activeDeckId);
            currentDecks = FlashcardStorage.getDecks();
            studyStats = { mastered: 0, review: 0 };
            loadActiveDeck();
        }
    }

    /**
     * Assessment: Mark Mastered or Review
     */
    function markCardAssessment(isMastered) {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length === 0) return;

        const card = deck.cards[currentCardIndex];
        FlashcardStorage.updateCard(activeDeckId, card.id, { mastered: isMastered });
        
        currentDecks = FlashcardStorage.getDecks();
        updateDeckStats();

        if (isMastered) {
            studyStats.mastered++;
        } else {
            studyStats.review++;
        }

        // Auto move to next card
        goToNextCard();
    }

    /**
     * Show Deck Completion Summary Modal
     */
    function showSummaryModal() {
        const deck = getActiveDeck();
        const total = deck ? deck.cards.length : 0;
        const mastered = deck ? deck.cards.filter(c => c.mastered).length : 0;
        const percentage = total > 0 ? Math.round((mastered / total) * 100) : 0;

        summaryScoreText.innerHTML = `
            You completed <strong>${deck.title}</strong>!<br/><br/>
            Score: <span style="color:#10b981;font-weight:700;">${mastered} / ${total}</span> cards mastered (${percentage}%).
        `;

        summaryModalOverlay.classList.add('is-active');
    }

    /**
     * Modal Operations (Add / Edit)
     */
    function openAddModal() {
        isEditingCardId = null;
        cardModalTitle.textContent = 'Add New Flashcard';
        cardQuestionInput.value = '';
        cardAnswerInput.value = '';
        cardCategoryInput.value = getActiveDeck()?.category || 'General';
        cardDifficultyInput.value = 'Medium';
        cardModalOverlay.classList.add('is-active');
        cardQuestionInput.focus();
    }

    function openEditModal() {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length === 0) return;

        const card = deck.cards[currentCardIndex];
        isEditingCardId = card.id;
        cardModalTitle.textContent = 'Edit Flashcard';
        cardQuestionInput.value = card.question;
        cardAnswerInput.value = card.answer;
        cardCategoryInput.value = card.category || deck.category || 'General';
        cardDifficultyInput.value = card.difficulty || 'Medium';
        cardModalOverlay.classList.add('is-active');
    }

    function closeModal() {
        cardModalOverlay.classList.remove('is-active');
    }

    function handleCardFormSubmit(e) {
        e.preventDefault();

        const question = cardQuestionInput.value.trim();
        const answer = cardAnswerInput.value.trim();
        const category = cardCategoryInput.value.trim();
        const difficulty = cardDifficultyInput.value;

        if (!question || !answer) {
            alert('Please enter both a question and an answer.');
            return;
        }

        if (isEditingCardId) {
            // Update Card
            FlashcardStorage.updateCard(activeDeckId, isEditingCardId, {
                question, answer, category, difficulty
            });
        } else {
            // Add Card
            FlashcardStorage.addCard(activeDeckId, {
                question, answer, category, difficulty
            });
        }

        currentDecks = FlashcardStorage.getDecks();
        closeModal();
        renderDeckDropdown();

        if (isEditingCardId) {
            renderCurrentCard();
        } else {
            // Jump to newly added card at end
            const deck = getActiveDeck();
            currentCardIndex = deck.cards.length - 1;
            loadActiveDeck();
            currentCardIndex = deck.cards.length - 1;
            renderCurrentCard();
        }
    }

    function handleDeleteCard() {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length === 0) return;

        const card = deck.cards[currentCardIndex];
        if (confirm('Are you sure you want to delete this flashcard?')) {
            FlashcardStorage.deleteCard(activeDeckId, card.id);
            currentDecks = FlashcardStorage.getDecks();
            renderDeckDropdown();
            loadActiveDeck();
        }
    }

    function handleCreateNewDeck() {
        const title = prompt('Enter a title for your new flashcard deck:');
        if (!title || !title.trim()) return;

        const description = prompt('Enter a short description (optional):') || '';
        const category = prompt('Enter category name (e.g. History, Math, Science):') || 'General';

        const newDeck = FlashcardStorage.createDeck(title.trim(), description.trim(), category.trim(), '✨');
        currentDecks = FlashcardStorage.getDecks();
        activeDeckId = newDeck.id;
        FlashcardStorage.setActiveDeckId(activeDeckId);

        renderDeckDropdown();
        loadActiveDeck();
        openAddModal(); // prompt user to add first card
    }

    function toggleBookmark() {
        const deck = getActiveDeck();
        if (!deck || deck.cards.length === 0) return;

        const card = deck.cards[currentCardIndex];
        const newBookmarkState = !card.bookmarked;

        FlashcardStorage.updateCard(activeDeckId, card.id, { bookmarked: newBookmarkState });
        currentDecks = FlashcardStorage.getDecks();
        cardBookmarkBtn.innerHTML = newBookmarkState ? '⭐' : '☆';
    }

    /**
     * Event Listeners Wiring
     */
    function setupEventListeners() {
        // Deck Select Switch
        deckSelect.addEventListener('change', (e) => {
            activeDeckId = e.target.value;
            FlashcardStorage.setActiveDeckId(activeDeckId);
            loadActiveDeck();
        });

        // Flip Card Click
        flashcard.addEventListener('click', (e) => {
            // Don't flip if clicking action buttons inside card header
            if (e.target.closest('.card-tools') || e.target.closest('.btn')) return;
            flipCard();
        });

        flipCardBtn.addEventListener('click', flipCard);
        prevCardBtn.addEventListener('click', goToPrevCard);
        nextCardBtn.addEventListener('click', goToNextCard);
        shuffleBtn.addEventListener('click', shuffleDeck);
        resetDeckBtn.addEventListener('click', resetDeck);

        // Card Tools & Modals
        addCardHeaderBtn.addEventListener('click', openAddModal);
        editCardBtn.addEventListener('click', openEditModal);
        deleteCardBtn.addEventListener('click', handleDeleteCard);
        cardBookmarkBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleBookmark();
        });

        closeModalBtn.addEventListener('click', closeModal);
        cancelModalBtn.addEventListener('click', closeModal);
        cardForm.addEventListener('submit', handleCardFormSubmit);

        newDeckBtn.addEventListener('click', handleCreateNewDeck);

        // Assessment Buttons
        markMasteredBtn.addEventListener('click', () => markCardAssessment(true));
        markReviewBtn.addEventListener('click', () => markCardAssessment(false));

        // Summary Modal
        summaryRestartBtn.addEventListener('click', () => {
            summaryModalOverlay.classList.remove('is-active');
            resetDeck();
        });
        summaryCloseBtn.addEventListener('click', () => {
            summaryModalOverlay.classList.remove('is-active');
        });

        // JSON Export & Import
        exportBtn.addEventListener('click', () => {
            FlashcardStorage.exportDecksJSON();
        });

        importBtn.addEventListener('click', () => {
            importFileInput.click();
        });

        importFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const success = FlashcardStorage.importDecksJSON(event.target.result);
                if (success) {
                    alert('Decks imported successfully!');
                    initApp();
                }
            };
            reader.readAsText(file);
        });

        // Keyboard Navigation Shortcuts
        document.addEventListener('keydown', (e) => {
            // Disable when modal is open or user typing in an input
            if (cardModalOverlay.classList.contains('is-active') || ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
                return;
            }

            if (e.code === 'Space') {
                e.preventDefault();
                flipCard();
            } else if (e.code === 'ArrowRight') {
                e.preventDefault();
                goToNextCard();
            } else if (e.code === 'ArrowLeft') {
                e.preventDefault();
                goToPrevCard();
            }
        });
    }
});
