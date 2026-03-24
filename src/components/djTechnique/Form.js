import React from "react";
import { MaterialSymbol } from "react-material-symbols";

const DjTechniqueForm = ({
  inputValues,
  handleInputChange,
  handleFileChange,
  setInputValues,
}) => {
  function setRandomIdentifier() {
    // Generate a random 9-digit number
    const randomNumber = Math.floor(Math.random() * 90000000) + 10000000;

    const updateInputValue = (key, value) => {
      setInputValues((prevState) => ({
        ...prevState,
        [key]: value,
      }));
    };

    updateInputValue("djTechniqueIdentifier", randomNumber);
  }

  return (
    <div className="w-full flex flex-col items-start justify-start">
      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueTemplate"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Template:
        </label>
        <select
          onChange={handleInputChange}
          name="djTechniqueTemplate"
          className="cursor-pointer bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          value={inputValues.djTechniqueTemplate}
        >
          {/* <option value="normal">Normal</option>
          <option value="effect">Effect</option>
          <option value="trap">Trap</option>
          <option value="spell">Spell</option>
          <option value="fusion">Fusion</option>
          <option value="ritual">Ritual</option>
          <option value="token">Token</option>
          <option value="synchro">Synchro</option> */}
          <option value="dark-synchro">Dark Syncrho</option>
          <option value="action">Action</option>
        </select>
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="name"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Name:
        </label>
        <input
          type="text"
          name="name"
          className="bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          value={inputValues.name}
          onChange={handleInputChange}
        />
      </div>

      {inputValues.djTechniqueTemplate !== "spell" &&
        inputValues.djTechniqueTemplate !== "trap" && (
          <div className="w-full mb-4">
            <label
              htmlFor="djTechniqueElement"
              className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
            >
              Element:
            </label>
            <select
              onChange={handleInputChange}
              name="djTechniqueElement"
              className="cursor-pointer bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              value={inputValues.djTechniqueElement}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="fire">Fire</option>
              <option value="earth">Earth</option>
              <option value="water">Water</option>
              <option value="wind">Wind</option>
              <option value="laugh">Laugh</option>
              <option value="divine">Divine</option>
            </select>
          </div>
        )}

      {inputValues.djTechniqueTemplate !== "spell" &&
        inputValues.djTechniqueTemplate !== "trap" && (
          <div className="w-full mb-4">
            <label
              htmlFor="djTechniqueLevel"
              className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
            >
              Level:
            </label>
            <input
              type="range"
              name="djTechniqueLevel"
              min="0"
              max="12"
              className="cursor-pointer bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
              onChange={handleInputChange}
              value={inputValues.djTechniqueLevel}
            />
            <div className="flex justify-between mt-2 text-xs text-gray-600 select-none">
              {Array.from({ length: 13 }, (_, index) => (
                <span key={index} className="w-8 text-center">
                  {index}
                </span>
              ))}
            </div>
          </div>
        )}

      <div className="w-full mb-4">
        <label
          htmlFor="image"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Artwork:
        </label>
        <input
          onChange={handleFileChange}
          type="file"
          accept="image/*"
          className="block w-full cursor-pointer border border-gray-200 shadow-sm rounded-lg text-sm focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 file:bg-gray-50 file:border-0 file:cursor-pointer file:me-4 file:p-2.5 dark:file:bg-neutral-700 dark:file:text-neutral-400"
        />
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueEdition"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Edition:
        </label>
        <input
          type="text"
          name="djTechniqueEdition"
          className="bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          value={inputValues.djTechniqueEdition}
          onChange={handleInputChange}
        />
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueCardNumber"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Card/Set Number:
        </label>
        <input
          type="text"
          name="djTechniqueCardNumber"
          className="bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          value={inputValues.djTechniqueCardNumber}
          onChange={handleInputChange}
        />
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueCardType"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Type:
        </label>
        <input
          type="text"
          name="djTechniqueCardType"
          className="bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          onChange={handleInputChange}
          value={inputValues.djTechniqueCardType}
        />
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueEffect"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Effect:
        </label>
        <input
          type="text"
          name="djTechniqueEffect"
          className="bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          onChange={handleInputChange}
          value={inputValues.djTechniqueEffect}
        />
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueAttack"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Attack:
        </label>
        <input
          type="range"
          name="djTechniqueAttack"
          min="0"
          max="9900"
          step="100"
          className="pl-0.5 pr-0.25 cursor-pointer bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          onChange={handleInputChange}
          value={inputValues.djTechniqueAttack}
        />
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueDefense"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Defense:
        </label>
        <input
          type="range"
          name="djTechniqueDefense"
          min="0"
          max="9900"
          step="100"
          className="pl-0.5 pr-0.25 cursor-pointer bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          onChange={handleInputChange}
          value={inputValues.djTechniqueDefense}
        />
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueIdentifier"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Identifier:
        </label>
        <div className="w-full relative">
          <input
            type="text"
            name="djTechniqueIdentifier"
            className="bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            value={inputValues.djTechniqueIdentifier}
            onChange={handleInputChange}
          />
          <div
            onClick={() => setRandomIdentifier()}
            className="group absolute right-[5px] top-[5px] cursor-pointer select-none flex items-center justify-center text-neutral-900 bg-white border border-neutral-300 focus:outline-none hover:bg-neutral-100 focus:ring-4 focus:ring-neutral-100 font-medium rounded-lg text-sm w-8 h-8  dark:bg-neutral-800 dark:text-white dark:border-neutral-600 dark:hover:bg-neutral-700 dark:hover:border-neutral-600 dark:focus:ring-neutral-700 shadow-xl hover:shadow-2xl"
          >
            <MaterialSymbol
              icon="casino"
              size={20}
              fill
              className="rotate-[15deg] group-hover:rotate-[-5deg] transition-all relative"
            />
          </div>
        </div>
      </div>

      <div className="w-full mb-4">
        <label
          htmlFor="djTechniqueCopyright"
          className="block select-none mb-1 text-xs font-medium text-neutral-900 dark:text-neutral-300"
        >
          Copyright:
        </label>
        <input
          type="text"
          name="djTechniqueCopyright"
          className="bg-neutral-50 border border-neutral-300 text-neutral-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-neutral-800 dark:border-neutral-600 dark:placeholder-neutral-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
          value={inputValues.djTechniqueCopyright}
          onChange={handleInputChange}
        />
      </div>
    </div>
  );
};

export default DjTechniqueForm;
