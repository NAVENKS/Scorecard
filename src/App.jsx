import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [batsmen1Name, setBatsmen1Name] = useState("Player1");
  const [batsmen2Name, setBatsmen2Name] = useState("Player2");
  const [bowlerName, setBowlerName] = useState("Player3");
  const [batsmen1ScoreRun, setBatsmen1ScoreRun] = useState(0);
  const [batsmen2ScoreRun, setBatsmen2ScoreRun] = useState(0);
  const [batsmen1ScoreBall, setBatsmen1ScoreBall] = useState(0);
  const [batsmen2ScoreBall, setBatsmen2ScoreBall] = useState(0);
  const [runRate, setRunRate] = useState(0);
  const [bowlerScoreWicket, setBowlerScoreWicket] = useState(0);
  const [bowlerScoreRun, setBowlerScoreRun] = useState(0);
  const [overDetails, setOverDetails] = useState(0.0);
  const [inStrike, setInStrike] = useState(true);
  const [totalRun, setTotalRun] = useState(0);
  const [totalWicket, setTotalWicket] = useState(0);
  const [player, setPlayer] = useState([]);
  const [lastSix, setLastSix] = useState([]);
  const [bowler, setBowler] = useState("");
  const [bowl, setBowl] = useState(0);
  const [bat, setBat] = useState(2);
  const [bat1, setBat1] = useState(0);
  const [bat2, setBat2] = useState(1);

  function OverDetails() {
    setOverDetails((prev) => {
      const currentOver = Math.floor(prev);
      const currentBall = (prev % 1) * 10;
      if (currentOver >= 2) alert("Over Completed");
      else if (currentBall >= 5) {
        return currentOver + 1;
      } else {
        return parseFloat((prev + 0.1).toFixed(1));
      }
    });
  }

  function updateLastSix() {
    const value = document.querySelector(".input").value;
    const currentBall = (overDetails % 1) * 10;
    setLastSix((prev) => {
      const updated = [...prev, value];
      if (currentBall >= 5) {
        // const container = document.querySelector(".timeline");
        // container.innerHTML="";
        return [];
      }
      return updated;
    });
  }

  function InStrike() {
    const value = parseInt(document.querySelector(".input").value);
    switch (value) {
      case 1:
        setInStrike((prv) => !prv);
        break;
      case 2:
        setInStrike((prev) => prev);
        break;
      case 3:
        setInStrike((prv) => !prv);
        break;
    }
  }

  function BatsmenScoreRun() {
    const run = parseInt(document.querySelector(".input").value);
    if (inStrike) {
      setBatsmen1ScoreRun((prev) => (prev += run));
      setBatsmen1ScoreBall((prev) => (prev += 1));
    } else {
      setBatsmen2ScoreRun((prev) => (prev += run));
      setBatsmen2ScoreBall((prev) => (prev += 1));
    }
  }

  function TotalRuns() {
    const runs = parseInt(document.querySelector(".input").value);
    setTotalRun((prev) => (prev += runs));
  }

  // function TotalWickets() {
  //   setTotalRun((prev) => (prev += runs));
  // }

  function handleClick() {
    InStrike();
    OverDetails();
    BatsmenScoreRun();
    TotalRuns();
    updateLastSix();
    // TotalWickets();
    BowlerScore();
  }
  function BowlerScore() {
    const run = parseInt(document.querySelector(".input").value);
    setBowlerScoreRun((prev) => prev + run);
  }

  useEffect(() => {
    if (overDetails === 0) {
      setRunRate(0);
    } else {
      setRunRate((totalRun / overDetails).toFixed(2));
    }
  }, [totalRun, overDetails]);

  useEffect(() => {
    const balls = Math.round((overDetails % 1) * 10);
    if (balls === 0 && overDetails !== 0) {
      setInStrike((prev) => !prev);
    }
  }, [overDetails]);

  useEffect(() => {
    const balls = Math.round((overDetails % 1) * 10);
    if (balls === 0 && overDetails !== 0) {
      setBowlerScoreRun(0);
      setBowlerScoreWicket(0);
    }
  }, [overDetails]);

  useEffect(() => {
    const balls = Math.round((overDetails % 1) * 10);
    if (balls === 0 && overDetails !== 0) {
      setBowl((prev) => {
        if (prev >= player.team2.length - 1) return 0;
        else return ++prev;
      });
      console.log(bowl);
    }
  }, [overDetails]);

  useEffect(() => {
    fetch("http://localhost:5000")
      .then((res) => res.json())
      .then((data) => {
        setPlayer(data);
        console.log(data);
      })
      .catch((err) => console.error(err));
  }, []);

  function handleWicket() {
    const currentBall = (overDetails % 1) * 10;
    setBat((prev) => ++prev);
    setTotalWicket((prev) => ++prev);
    setBowlerScoreWicket((prev) => ++prev);
    if (bat >= player.team1.length) alert("All out");
  }
  function changePlayer() {
    if (inStrike) {
      setBat1(bat);
      setBatsmen1ScoreRun(0);
      setBatsmen1ScoreBall(0);
    } else {
      setBat2(bat);
      setBatsmen2ScoreRun(0);
      setBatsmen2ScoreBall(0);
    }
  }

  return (
    <>
      <input type="text" className="input"></input>
      <button onClick={handleClick}>👍</button>
      <div className="extra-controls">
        <button
          className="wide"
          onClick={() => {
            setLastSix((prev) => {
              const updated = [...prev, -1];
              return updated;
            });
            setTotalRun((prev) => ++prev);
          }}
        >
          Wide
        </button>
        <button
          className="noball"
          onClick={() => {
            setLastSix((prev) => {
              const updated = [...prev, -2];
              return updated;
            });
            setTotalRun((prev) => ++prev);
          }}
        >
          No Ball
        </button>
        <button
          className="wicket"
          onClick={() => {
            setLastSix((prev) => {
              const updated = [...prev, -3];
              return updated;
            });
            handleWicket();
            changePlayer();
          }}
        >
          Wicket
        </button>
      </div>
      <div>
        <div>
          <div className="teamLogo">CSK vs MI</div>
          <div className="overs">Overs: {overDetails}</div>
        </div>
        <div className="batsmenScore">
          <div>
            <span className="batsmen1">
              {player.team1?.[bat1]?.player_name}
              {inStrike ? "*" : ""}
            </span>
            <span className="batsmen1Score">
              {batsmen1ScoreRun}({batsmen1ScoreBall})
            </span>
          </div>
          <div>
            <span className="batsmen2">
              {player.team1?.[bat2]?.player_name}
              {!inStrike ? "*" : ""}
            </span>
            <span className="batsmen2Score">
              {batsmen2ScoreRun}({batsmen2ScoreBall})
            </span>
          </div>
        </div>
        <div className="runrate">
          RunRate: <span>{runRate}</span>
        </div>
        <div className="total">
          total:{" "}
          <span>
            {totalWicket}-{totalRun}
          </span>
        </div>

        <div>
          <div className="bowlerScore">
            <span>{player.team2?.[bowl]?.player_name}</span>
            <span>
              {bowlerScoreWicket}-{bowlerScoreRun}
            </span>
          </div>
          <div className="timeline">
            {lastSix.map((item, index) => {
              if (item === -1) {
                return <div key={index}>Wd</div>;
              } else if (item === -2) {
                return <div key={index}>Nb</div>;
              } else if(item===-3) {
                return <div key={index}>W</div>;
              }
              else
                return <div key={index}>{item}</div>;
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
