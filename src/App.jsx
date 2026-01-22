import React from 'react'
import {languages} from './languages'
import {getFarewellText, getRandomWord} from './utils'
import {clsx} from 'clsx';
import Confetti from "react-confetti"

export default function App() {

  const [currentWord, setcurrentWord] = React.useState(() => getRandomWord())

  const [guessedLetters, setGuessedLettres] = React.useState([])
  console.log(guessedLetters)

  const numGuessesLeft = languages.length - 1

  const wrongGuesssCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length

  const isGameWon = currentWord.split("").every(letter => guessedLetters.includes(letter))

  const isGameLost = wrongGuesssCount >= numGuessesLeft

  const isGameOver = isGameWon || isGameLost

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1]

  const isLastGuessIncorrect = lastGuessedLetter && !currentWord.includes(lastGuessedLetter) //buss wo word vurrent letter mai na ata ho

  const alphabet = "abcdefghijklmnopqrstuvwxyz" //For the keyboard

  function addGuessedLetter(letter){
    setGuessedLettres(prevLetters => 
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter]
    )
  }

  function startNewGame(){
    setcurrentWord(getRandomWord())
    setGuessedLettres([])
  }

  const languageEl = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuesssCount
    
    const styles ={
      backgroundColor: lang.backgroundColor,
      color: lang.color
    }

    const className = clsx("chip", isLanguageLost && "lost")

    return (
      <span 
        className={className} 
        style={styles}
        key={lang.name} //using as id
      >
        {lang.name}
      </span>
        )
    })

    const letterEl = currentWord.split("").map((letter, index) => {

      const shouldRevealLetter = isGameLost || guessedLetters.includes(letter)

      const letterClassName = clsx(
        isGameLost && !guessedLetters.includes(letter) && "missed-letter"
      )

      return(
      <span key = {index}>{
      shouldRevealLetter ? letter.toUpperCase() : ""
        }</span>
    )
  })

    const alphabetEl = alphabet.split("").map(alpha =>{ 

      const isGuessed = guessedLetters.includes(alpha)

      const isCorrect = isGuessed && currentWord.includes(alpha)

      const isWrong = isGuessed && !currentWord.includes(alpha)

      const className = clsx({
        correct: isCorrect,
        wrong: isWrong,
      })

      return(
        <button 
          className={className}
          key = {alpha}
          disabled={isGameOver}
          aria-disabled={guessedLetters.includes(alpha)}
          aria-label={`Letter ${alpha}`}
          onClick={() => addGuessedLetter(alpha)}
          > 
          {alpha.toUpperCase()}
        </button>
    )
  })

  const gameStatus = clsx("game-status", {
    won: isGameWon,
    lost: isGameLost,
    over: !isGameOver && isLastGuessIncorrect
  })

  function renderGameStatus(){
    if(!isGameOver && isLastGuessIncorrect){
      return (
      <p className='farewell-msg'>
        {getFarewellText(languages[wrongGuesssCount-1].name)}
        </p>
        )
    }

    if(isGameWon){
      return(
        <>
          <h2>You win!</h2>
          <p>Well done! 🎉</p>
        </>
      )
    } 
    if(isGameLost) {
      return(
        <>
          <h2>Game over!</h2>
          <p>You lose! Better start learning Assembly 😭</p>
        </>
      )
    }
    return null
  }

  return (
    <main>
      {
        isGameWon && 
          <Confetti
            recycle={false}
            numberOfPieces={1000}
          />
      }
      <header>
        <h1>ASSEMBLY: ENDGAME</h1>
        <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!</p>
        </header>

      <section
      aria-live="polite"
      role="status"
      className={gameStatus}>
          {renderGameStatus()}
      </section>

      <section className="language-chips">
          {languageEl}
      </section>

      <section className='word'>
          {letterEl}
      </section>

{/* Combined visually-hidden aria-live region for status updates  */}
      <section className="sr-only" 
          aria-live="polite" 
          role="status">
          <p>
            {currentWord.includes(lastGuessedLetter) ? 
            `Correct! The letter ${lastGuessedLetter} is in the word.` : 
            `Sorry, the letter ${lastGuessedLetter} is not in the word.`
            }
            You have {numGuessesLeft} attempts left.
          </p>

          <p>Current word: {currentWord.split("").map(letter => 
          guessedLetters.includes(letter) ? letter + "." : "blank.")
          .join(" ")}</p>
      </section>
        
      <section className='alpha'>
          {alphabetEl}
      </section>
        {isGameOver && 
        <button 
        className="new-game"
        onClick={startNewGame}
        >New Game</button>}
    </main>
  )
}
