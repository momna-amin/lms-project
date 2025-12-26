import styled from 'styled-components';
import { Button } from '@mui/material';

export const RedButton = styled(Button)`
  && {
    background-color: #d32f2f;
    color: white;
    margin-left: 4px;
    transition: all 0.3s ease;
    &:hover {
      background-color: #b71c1c;
      border-color: #b71c1c;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const BlackButton = styled(Button)`
  && {
    background-color: #212121;
    color: white;
    margin-left: 4px;
    transition: all 0.3s ease;
    &:hover {
      background-color: #424242;
      border-color: #424242;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const DarkRedButton = styled(Button)`
  && {
    background-color: #650909;
    color: white;
    transition: all 0.3s ease;
    &:hover {
      background-color: #8b0000;
      border-color: #8b0000;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const BlueButton = styled(Button)`
  && {
    background-color: #1a237e;
    color: #fff;
    transition: all 0.3s ease;
    &:hover {
      background-color: #283593;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const PurpleButton = styled(Button)`
  && {
    background-color: #4a148c;
    color: #fff;
    transition: all 0.3s ease;
    &:hover {
      background-color: #6a1b9a;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const LightPurpleButton = styled(Button)`
  && {
    background-color: #7e57c2;
    color: #fff;
    transition: all 0.3s ease;
    &:hover {
      background-color: #5e35b1;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const GreenButton = styled(Button)`
  && {
    background-color: #2e7d32;
    color: #fff;
    transition: all 0.3s ease;
    &:hover {
      background-color: #1b5e20;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const BrownButton = styled(Button)`
  && {
    background-color: #4e342e;
    color: white;
    transition: all 0.3s ease;
    &:hover {
      background-color: #3e2723;
      border-color: #3e2723;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;

export const IndigoButton = styled(Button)`
  && {
    background-color: #283593;
    color: white;
    transition: all 0.3s ease;
    &:hover {
      background-color: #1a237e;
      border-color: #1a237e;
      box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    }
  }
`;
