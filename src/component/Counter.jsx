import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  resetToZero,
  userInput,
} from "../features/counter/counterSlice";

function Counter() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  const handleChange = (e) => {
    dispatch(userInput(e.target.value));
  };

  return (
    <>
      <div>
        <p>
          Сделать приложение-счётчик:
          <br />- Кнопки +1, -1, +N (число берётся из input).
          <br />- Кнопка reset.
          <br />- Если значение = 0 → кнопка -1 неактивна.
          <br />- Всё состояние хранить в Redux Toolkit (createSlice).
        </p>
        <h3>Value: {value}</h3>
        {value > 0 && (
          <button
            onClick={() => {
              dispatch(decrement());
            }}
          >
            -1
          </button>
        )}
        <button
          onClick={() => {
            dispatch(increment());
          }}
        >
          +1
        </button>
        <button
          onClick={() => {
            dispatch(incrementByAmount(5));
          }}
        >
          +5
        </button>
        <button
          onClick={() => {
            dispatch(resetToZero());
          }}
        >
          reset
        </button>
        <input
          type="number"
          onChange={handleChange}
          placeholder="enter a number"
        />
      </div>
    </>
  );
}

export default Counter;
