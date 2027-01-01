import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { setScores } from "../redux/reducers/GameState";

type PlayerScoreProps = {
  name: string;
  scores: number[];
};

const PlayerScores = ({ name, scores }: PlayerScoreProps) => {
  const [showInput, setShowInput] = useState(false);
  const [score, setScore] = useState("");
  const [editingIndex, setEditingIndex] = useState<number>(-1);

  const { scores: globalScores } = useSelector(
    (state: RootState) => state?.gameState || {},
  );
  const dispatch = useDispatch();

  const _handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;

    // Add validation for non numeric values
    const normalizedVal = value?.trim();
    const isNumber = !isNaN(+normalizedVal);

    if (!isNumber) return;

    setScore(value);
  };

  const _handleBlur = (editingIndex?: number) => {
    setShowInput(false);
    if (!score) return;

    const scoresCopy = structuredClone(globalScores);

    if (editingIndex! > -1) {
      scoresCopy[name].scores.splice(editingIndex, 1, +score);
      scoresCopy[name].totalScore = scoresCopy[name].scores.reduce(
        (total: number, currentScore: number) => total + currentScore,
        0,
      );

      setEditingIndex(-1);
    } else {
      scoresCopy[name]?.scores?.push(+score);
      scoresCopy[name].totalScore += +score;
    }

    dispatch(setScores(scoresCopy));
    setScore("");
  };

  const _handleEdit = (index: number, currentScore: number) => {
    setEditingIndex(index);
    setScore(String(currentScore));
  };

  return (
    <div className="scores__wrapper-player">
      <div className="name">
        <p>{name}</p>
      </div>

      {scores?.length
        ? scores?.map((s, index: number) =>
            editingIndex === index ? (
              <input
                key={index}
                type="tel"
                className="player__score-input"
                autoFocus
                value={score}
                onChange={_handleChange}
                onBlur={() => _handleBlur(index)}
              />
            ) : (
              <p
                key={index}
                className="score"
                onClick={() => _handleEdit(index, s)}
              >
                {s}
              </p>
            ),
          )
        : null}

      {showInput && (
        <input
          type="tel"
          className="player__score-input"
          autoFocus
          value={score}
          onChange={_handleChange}
          onBlur={() => _handleBlur()}
          required
        />
      )}

      <p className="player__score-total">
        Total: <span>{globalScores[name]?.totalScore}</span>
      </p>

      <button
        className="btn-primary add-btn"
        onClick={() => setShowInput(true)}
      >
        +
      </button>
    </div>
  );
};

export default PlayerScores;
