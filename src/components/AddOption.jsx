
import React, { useState } from 'react';

const AddOption = ({ handleAddOption }) => {
  const [error, setError] = useState(undefined);

  const handleSubmit = (e) => {
    e.preventDefault();

    const option = e.target.elements.option.value.trim();

    const errorMessage = handleAddOption(option);

    setError(errorMessage);

    if (!errorMessage) {
      e.target.elements.option.value = '';
    }
  };

  return (
    <div>
      {error && (
        <p className="add-option-error">
          {error}
        </p>
      )}

      <form className="add-option-form" onSubmit={handleSubmit}>
        <input
          className="add-option__input"
          type="text"
          name="option"
          placeholder="Enter an option..."
        />

        <button className="button" type="submit">
          Add Option
        </button>
      </form>
    </div>
  );
};

export default AddOption;