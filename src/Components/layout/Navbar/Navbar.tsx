import { useState } from 'react';
import {
  IconTrophy,
  IconLayoutDashboard,
  IconCalendarWeek,
  IconSoccerField,
  IconClipboardText,
  IconUsersGroup,
  IconCoin,
} from '@tabler/icons-react';
import { Code, Group } from '@mantine/core';
import classes from './Navbar.module.css';

const data = [
  { link: '', label: 'Dashboard', icon: IconLayoutDashboard  },
  { link: '', label: 'Elenco', icon: IconUsersGroup },
  { link: '', label: 'Escalação', icon: IconSoccerField },
  { link: '', label: 'Táticas', icon: IconClipboardText },
  { link: '', label: 'Calendário', icon: IconCalendarWeek },
  { link: '', label: 'Liga', icon: IconTrophy },
  { link: '', label: 'Mercado', icon: IconCoin },
];

export function Navbar() {
  const [active, setActive] = useState('Dashboard');

  const links = data.map((item) => (
    <a
      className={classes.link}
      data-active={item.label === active || undefined}
      href={item.link}
      key={item.label}
      onClick={(event) => {
        event.preventDefault();
        setActive(item.label);
      }}
    >
      <item.icon className={classes.linkIcon} stroke={1.5} />
      <span>{item.label}</span>
    </a>
  ));

  return (
    <nav className={classes.navbar}>
      <div className={classes.navbarMain}>
        <Group className={classes.header} justify="space-between">
          <h3>Manager</h3>
          <img className={classes.logo} src="/favicon.ico" alt="Manager" />
          <Code fw={700}>v0.0.1-alpha</Code>
        </Group>
        {links}
      </div>
    </nav>
  );
}