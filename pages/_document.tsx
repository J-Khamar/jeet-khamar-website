import { Html, Head, Main, NextScript } from 'next/document';
import { themeStorageKey } from '@/lib/theme';

const restoreTheme = `try {
  var savedTheme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {}`;

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
