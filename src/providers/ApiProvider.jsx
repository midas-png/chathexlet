import React from 'react';
import { useDispatch } from 'react-redux';

import { ApiContext } from '../contexts/index.jsx';
import { actions as channelsActions } from '../slices/channelsSlice.js';
import { actions as messagesActions } from '../slices/messagesSlice.js';

const ApiProvider = ({ children }) => {
  const dispatch = useDispatch();

  const addMessage = async (body, channelId, username) => {
    const message = {
      id: Date.now(),
      body,
      channelId,
      username,
      createdAt: new Date().toISOString(),
    };
    dispatch(messagesActions.addMessage(message));
  };

  const addChannel = async (values) => {
    const channel = {
      id: Date.now(),
      name: values.name,
      removable: true,
    };
    dispatch(channelsActions.addChannel(channel));
    dispatch(channelsActions.changeChannel(channel.id));
  };

  const renameChannel = async (id, name) => {
    dispatch(channelsActions.renameChannel({ id, changes: { name } }));
  };

  const removeChannel = async (id) => {
    dispatch(channelsActions.removeChannel(id));
  };

  return (
    <ApiContext.Provider value={{
      addChannel, addMessage, renameChannel, removeChannel,
    }}
    >
      {children}
    </ApiContext.Provider>
  );
};

export default ApiProvider;
