import React, { useState, useEffect } from 'react';
import { Plus, Calendar, Mic, MicOff } from 'lucide-react';

export const TaskInput = ({ onAddTask }) => {
  const [inputValue, setInputValue] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium'); // Default priority set to medium
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  useEffect(() => {
    // Check if browser supports speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0].transcript)
          .join('');
        
        setInputValue(transcript);
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    }
  }, []);

  const toggleListening = () => {
    if (!recognition) return;

    if (isListening) {
      recognition.stop();
    } else {
      setInputValue('');
      recognition.start();
      setIsListening(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddTask({
        text: inputValue.trim(),
        dueDate: dueDate,
        priority: priority
      });
      setInputValue('');
      setDueDate('');
    }
  };

  const handleKeyDown = (e) => {
    // Check for Ctrl+Enter or Cmd+Enter (Mac)
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault(); // Prevent default to avoid new line in textarea
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative mb-8">
      <div className="space-y-3">
        <div className="relative">
          <textarea
            type="text"
            value={inputValue}
            rows={3}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="What needs to be done?"
            className="w-full px-6 py-4 pr-24 text-lg border-2 border-gray-200 rounded-xl resize-none focus:border-blue-500 focus:outline-none transition-colors duration-200 bg-white shadow-sm no-scrollbar"
          />
          <div className="absolute right-2 bottom-0 transform -translate-y-1/2 flex gap-2">
            {recognition && (
              <button
                type="button"
                onClick={toggleListening}
                className={`p-2 rounded-lg transition-colors duration-200 ${
                  isListening 
                    ? 'bg-red-500 text-white hover:bg-red-600' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
            )}
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
            >
              <Plus size={20} />
            </button>
          </div>
        </div>
        
        <div className="flex gap-4">
          <div className="flex-1">
            <label htmlFor="dueDate" className="text-gray-500 text-sm mb-2">Due Date</label>
            <input
              type="date"
              id="dueDate"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full px-4 py-2 border-2 placeholder:text-gray-400 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors duration-200 text-gray-500"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="priority" className="text-gray-500 text-sm mb-2">Priority</label>
            <select
              id="priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-4 py-2 border-2 placeholder:text-gray-400 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition-colors duration-200 text-gray-500"
            >
              <option value="low" className="text-gray-800">Low Priority</option>
              <option value="medium" className="text-gray-800">Medium Priority</option>
              <option value="high" className="text-gray-800">High Priority</option>
            </select>
          </div>
        </div>
      </div>
    </form>
  );
};