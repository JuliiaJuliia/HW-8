import React, { useState, useEffect } from "react";

function ListItems() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addItem = () => {
    if (inputValue.trim() !== "") {
      setItems([...items, inputValue]);
      setInputValue("");
    }
  };

  // ❗ Намеренная ошибка (частые обновления)
  useEffect(() => {
    console.log("Компонент ListItems обновлен");
  }, [items]); // ← из-за items эффект вызывается каждый раз

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        value={inputValue}
        placeholder="Введите элемент..."
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={addItem}>Добавить</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListItems;
