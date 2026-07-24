/**
 * CodeAlpha Flashcard Quiz App - Storage Module
 * Manages LocalStorage, Deck CRUD, and JSON import/export
 */

const STORAGE_KEY = 'codealpha_flashcards_decks';
const ACTIVE_DECK_KEY = 'codealpha_flashcards_active_deck';
const SCORES_KEY = 'codealpha_flashcards_scores';

class FlashcardStorage {
    /**
     * Get all decks from LocalStorage (or load defaults if empty)
     */
    static getDecks() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (!data) {
                this.saveDecks(DEFAULT_DECKS);
                return DEFAULT_DECKS;
            }
            return JSON.parse(data);
        } catch (e) {
            console.error('Failed to parse decks from storage, returning default decks', e);
            return DEFAULT_DECKS;
        }
    }

    /**
     * Save all decks to LocalStorage
     */
    static saveDecks(decks) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
        } catch (e) {
            console.error('Failed to save decks to storage', e);
        }
    }

    /**
     * Get active deck ID
     */
    static getActiveDeckId() {
        return localStorage.getItem(ACTIVE_DECK_KEY) || 'deck-web-dev';
    }

    /**
     * Save active deck ID
     */
    static setActiveDeckId(deckId) {
        localStorage.setItem(ACTIVE_DECK_KEY, deckId);
    }

    /**
     * Add a new card to a specific deck
     */
    static addCard(deckId, cardData) {
        const decks = this.getDecks();
        const deck = decks.find(d => d.id === deckId);
        if (!deck) return false;

        const newCard = {
            id: 'card-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
            question: cardData.question,
            answer: cardData.answer,
            category: cardData.category || deck.category || 'General',
            difficulty: cardData.difficulty || 'Medium',
            mastered: false,
            bookmarked: false
        };

        deck.cards.push(newCard);
        this.saveDecks(decks);
        return newCard;
    }

    /**
     * Update an existing card in a deck
     */
    static updateCard(deckId, cardId, updatedData) {
        const decks = this.getDecks();
        const deck = decks.find(d => d.id === deckId);
        if (!deck) return false;

        const cardIndex = deck.cards.findIndex(c => c.id === cardId);
        if (cardIndex === -1) return false;

        deck.cards[cardIndex] = {
            ...deck.cards[cardIndex],
            ...updatedData
        };

        this.saveDecks(decks);
        return deck.cards[cardIndex];
    }

    /**
     * Delete a card from a deck
     */
    static deleteCard(deckId, cardId) {
        const decks = this.getDecks();
        const deck = decks.find(d => d.id === deckId);
        if (!deck) return false;

        deck.cards = deck.cards.filter(c => c.id !== cardId);
        this.saveDecks(decks);
        return true;
    }

    /**
     * Create a new deck
     */
    static createDeck(title, description, category, icon = '📁') {
        const decks = this.getDecks();
        const newDeck = {
            id: 'deck-' + Date.now(),
            title: title || 'Untitled Deck',
            description: description || '',
            category: category || 'Custom',
            icon: icon,
            cards: []
        };
        decks.push(newDeck);
        this.saveDecks(decks);
        return newDeck;
    }

    /**
     * Delete a deck
     */
    static deleteDeck(deckId) {
        let decks = this.getDecks();
        if (decks.length <= 1) {
            alert('Cannot delete the last remaining deck!');
            return false;
        }
        decks = decks.filter(d => d.id !== deckId);
        this.saveDecks(decks);
        return true;
    }

    /**
     * Reset deck progress (mark all cards unmastered)
     */
    static resetDeckProgress(deckId) {
        const decks = this.getDecks();
        const deck = decks.find(d => d.id === deckId);
        if (deck) {
            deck.cards.forEach(c => {
                c.mastered = false;
            });
            this.saveDecks(decks);
        }
    }

    /**
     * Export all decks as JSON file download
     */
    static exportDecksJSON() {
        const decks = this.getDecks();
        const jsonStr = JSON.stringify(decks, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CodeAlpha_Flashcards_Backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Import decks from JSON file string
     */
    static importDecksJSON(jsonString) {
        try {
            const importedDecks = JSON.parse(jsonString);
            if (!Array.isArray(importedDecks)) {
                throw new Error('Imported file format invalid: expected an array of decks.');
            }
            // Basic validation
            for (const d of importedDecks) {
                if (!d.id || !d.title || !Array.isArray(d.cards)) {
                    throw new Error(`Deck "${d.title || 'Unknown'}" lacks required fields (id, title, cards array).`);
                }
            }
            this.saveDecks(importedDecks);
            return true;
        } catch (err) {
            alert('Error importing JSON file: ' + err.message);
            return false;
        }
    }
}
