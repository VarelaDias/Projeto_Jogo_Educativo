import { database, getRandomWord } from './DataBase.js';

export class Gamelogic {
  constructor() {
    this.currentWord = '';
    this.score = 0;
    this.attempts = 0;
  }

  startNewRound() {
    this.currentWord = getRandomWord();
    return {    
        word: this.currentWord,
        message: this.currentWord
    };
  }

  checkAnswer(userInput) {
    this.attempts++;
    if(!this.currentWord) {
      return { correct: false, message: 'Nenhuma palavra atual para traduzir.' };
    }
    const acceptedTranslations = database[this.currentWord];
    const normalizedInput = userInput.trim().toLowerCase();

    const isCorrect = acceptedTranslations.some(translation => 
      translation.toLowerCase() === normalizedInput
    );
    if (isCorrect){
        this.score++;
        return { 
            correct: true, 
            message: 'Resposta correta!',
            score: this.score,
            attempts: this.attempts
        };
    } else {
        return { 
            correct: false, 
            message: `Resposta incorreta. Traduções aceitas: ${acceptedTranslations.join(', ')}`,
            score: this.score,
            attempts: this.attempts
        };
    }
  }

  getScore() {
    return {
      score: this.score,
      attempts: this.attempts,
      accuracy: this.attempts > 0 ? (this.score / this.attempts * 100).toFixed(2) : 0
    };
  }
}