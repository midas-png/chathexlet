import React from 'react';
import { Navbar } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

const Nav = () => {
  const { t } = useTranslation();

  return (
    <Navbar className="shadow-sm" bg="white" expand="lg">
      <div className="container">
        <Navbar.Brand>{t('ui.hexletChat')}</Navbar.Brand>
      </div>
    </Navbar>
  );
};

export default Nav;
