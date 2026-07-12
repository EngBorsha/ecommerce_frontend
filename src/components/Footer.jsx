import React from 'react';

const Footer = () => (
  <footer style={{ padding: '30px 0', textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>
    &copy; {new Date().getFullYear()} ShopMVC. Built with React, Node.js & MongoDB.
  </footer>
);

export default Footer;
