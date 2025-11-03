import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row } from 'react-bootstrap';

import { actions as channelsActions } from '../../slices/channelsSlice.js';
import { customSelectors as channelsSelectors } from '../../slices/channelsSlice.js';
import { customSelectors as messagesSelectors } from '../../slices/messagesSlice.js';

import Channels from './components/Channels';
import Messages from './components/Messages.jsx';
import Modal from '../common/Modal/index.js';

const Content = () => {
  const channels = useSelector(channelsSelectors.allChannels);
  const currentChannel = useSelector(channelsSelectors.currentChannel);
  const currentChannelMessages = useSelector(messagesSelectors.currentChannelMessages);

  if (!currentChannel) {
    return null;
  }

  return (
    <>
      <Channels channels={channels} currentChannelId={currentChannel.id} />
      <Messages channel={currentChannel} messages={currentChannelMessages} />
    </>
  );
};

const ChatPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Инициализируем моковые данные
    const mockChannels = [
      { id: 1, name: 'general', removable: false },
      { id: 2, name: 'random', removable: false },
    ];
    
    dispatch(channelsActions.addChannels(mockChannels));
    dispatch(channelsActions.changeChannel(1));
  }, [dispatch]);

  return (
    <Container className="h-100 my-4 overflow-hidden rounded shadow">
      <Row className="h-100 flex-md-row bg-white">
        <Content />
      </Row>
      <Modal />
    </Container>
  );
};

export default ChatPage;
