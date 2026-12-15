
import React, { useState, useEffect } from 'react';

import AddOption from './AddOption';
import Action from './Action';
import Header from './Header';
import Options from './Options';
import OptionModal from './OptionModal';

const IndecisionApp = () => {
  const [options, setOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(undefined);

  // Load saved options when component mounts
  useEffect(() => {
    try {
      const json = localStorage.getItem('options');
      const savedOptions = JSON.parse(json);

      if (Array.isArray(savedOptions)) {
        setOptions(savedOptions);
      }
    } catch (e) {
      console.error('Unable to load saved options:', e);
    }
  }, []);

  // Save options whenever they change
  useEffect(() => {
    localStorage.setItem('options', JSON.stringify(options));
  }, [options]);

  // Delete all options
  const handleDeleteOptions = () => {
    setOptions([]);
  };

  // Clear selected option
  const handleClearSelectedOption = () => {
    setSelectedOption(undefined);
  };

  // Delete individual option
  const handleDeleteOption = (optionToRemove) => {
    setOptions((prevOptions) =>
      prevOptions.filter((option) => option !== optionToRemove)
    );
  };

  // Randomly select an option
  const handlePick = () => {
    if (options.length === 0) return;

    const randomNum = Math.floor(Math.random() * options.length);
    const option = options[randomNum];

    setSelectedOption(option);
  };

  // Add a new option
  const handleAddOption = (option) => {
    if (!option || !option.trim()) {
      return 'Enter valid value to add item';
    }

    if (options.includes(option)) {
      return 'This option already exists';
    }

    setOptions((prevOptions) => [...prevOptions, option]);

    return undefined;
  };

  return (
    <div>
      <Header subtitle="Plan your weekend, expand your options!" />

      <div className="container">
        <Action
          hasOptions={options.length > 0}
          handlePick={handlePick}
        />

        <div className="widget">
          <Options
            options={options}
            handleDeleteOptions={handleDeleteOptions}
            handleDeleteOption={handleDeleteOption}
          />

          <AddOption
            handleAddOption={handleAddOption}
          />
        </div>

        <OptionModal
          selectedOption={selectedOption}
          handleClearSelectedOption={handleClearSelectedOption}
        />
      </div>
    </div>
  );
};

export default IndecisionApp;