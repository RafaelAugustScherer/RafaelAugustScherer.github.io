import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import styled from 'styled-components';
import { useTranslation } from 'react-i18next';
import { useDiscoveries } from '../discoveries/discoveriesContext';
import { THIS_YEAR, readYear, recordsUntil } from '../era';

const PROMPT = 'C:\\>';

const Screen = styled.div`
  position: absolute;
  inset: 0;
  z-index: 10;
  overflow-y: auto;
  padding: clamp(16px, 4vw, 40px);
  padding-bottom: 96px;
  background: #000;
  font-family: var(--mono);
  font-size: 14px;
  line-height: 1.6;
  color: #c8c8c8;
  cursor: text;
  pre {
    margin: 0;
    font: inherit;
    white-space: pre-wrap;
  }
  form {
    display: flex;
    gap: 8px;
  }
  input {
    flex: 1;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    font: inherit;
    color: inherit;
    text-transform: uppercase;
    caret-color: #c8c8c8;
  }
`;

interface DosScreenProps {
  onExit: () => void;
  onSetup: () => void;
}

const DosScreen = ({ onExit, onSetup }: DosScreenProps) => {
  const { t } = useTranslation();
  const { discover } = useDiscoveries();
  const [year] = useState(readYear);
  const [lines, setLines] = useState<string[]>([]);
  const [typed, setTyped] = useState('');
  const input = useRef<HTMLInputElement>(null);

  const files = recordsUntil(year).map((record) => ({
    ...record,
    file: `${record.name.split(' ')[0].toUpperCase()}.TXT`,
  }));

  useEffect(() => {
    discover('dos');
  }, [discover]);

  useEffect(() => {
    input.current?.scrollIntoView();
  }, [lines]);

  const typeFile = (name: string): string[] => {
    const found = files.find(({ file }) => file === name || file === `${name}.TXT`);
    if (!found) return [t('os.dos.fileNotFound')];
    const paragraphs = t(`experience.${found.tKey}`, { returnObjects: true }) as string[];
    return paragraphs.map((paragraph) => paragraph.replace(/<\/?strong>/g, ''));
  };

  const run = (cmd: string, arg: string): string[] => {
    if (cmd === 'HELP') return t('os.dos.help', { returnObjects: true }) as string[];
    if (cmd === 'VER') return [t('os.dos.banner', { year })];
    if (cmd === 'DIR') {
      return [...files.map(({ file, year: since }) => `${file.padEnd(16)}${since}`), t('os.dos.dirTotal', { count: files.length })];
    }
    if (cmd === 'TYPE') return typeFile(arg);
    return [t('os.dos.badCommand')];
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const [cmd = '', arg = ''] = typed.trim().toUpperCase().split(/\s+/);
    setTyped('');
    if (cmd === 'EXIT') return onExit();
    if (cmd === 'SETUP') return onSetup();
    if (cmd === 'CLS') return setLines([]);
    setLines([...lines, `${PROMPT}${typed.toUpperCase()}`, ...(cmd ? run(cmd, arg) : []), '']);
  };

  return (
    <Screen onClick={() => input.current?.focus()}>
      <pre role="log">
        {[t('os.dos.banner', { year }), t('os.dos.hint', { year: THIS_YEAR }), '', ...lines].join('\n')}
      </pre>
      <form onSubmit={submit}>
        <label htmlFor="dos-prompt">{PROMPT}</label>
        <input
          id="dos-prompt"
          ref={input}
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          autoFocus
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </Screen>
  );
};

export default DosScreen;
