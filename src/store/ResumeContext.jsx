/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useReducer } from 'react';

const initialState = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    role: '', // e.g., "Frontend Developer"
    summary: '',
  },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  theme: {
    font: 'serif', // serif, sans, mono
    accentColor: '#000000',
    template: 'minimalist' // minimalist, modern
  }
};

const ResumeContext = createContext();

const resumeReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_PERSONAL_INFO':
      return { ...state, personalInfo: { ...state.personalInfo, ...action.payload } };
    case 'ADD_SKILL':
      return { ...state, skills: [...state.skills, action.payload] };
    case 'REMOVE_SKILL':
      return { ...state, skills: state.skills.filter(s => s !== action.payload) };
    case 'SET_ROLE_DATA':
      // Pre-fill based on selected role
      return {
        ...state,
        personalInfo: { ...state.personalInfo, role: action.payload.role, summary: action.payload.summary },
        skills: action.payload.skills
      };
    case 'UPDATE_THEME':
      return { ...state, theme: { ...state.theme, ...action.payload } };
    default:
      return state;
  }
};

export const ResumeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  return (
    <ResumeContext.Provider value={{ state, dispatch }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => useContext(ResumeContext);
