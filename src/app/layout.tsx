import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import './globals.css';
import Copilotkit from '@copilotkit/react-core';
import { CopilotChat } from '@copilotkit/react-ui';
import '@copilotkit/react-assistants/dist/style.css';
import { CoAgentStateRender } from '@copilotkit/react-core/dist/types/coagent-action';
import { CoagentState } from '@copilotkit/react-core/dist/types/coagent-state';
import { CopilotChatProps } from '@copilotkit/react-ui/dist/components/chat/Chat';
import { CopilotChatIcons } from '@copilotkit/react-ui/dist/components/chat/ChatContext';
import { CopilotContext } from '@copilotkit/react-core';
import { useState } from 'react';
import { CopilotPopup } from '@copilotkit/react-ui';


export const metadata: Metadata = {
  title: 'Exit Connect – Navigate your pathway abroad',
  description: 'Find comprehensive resources on passports, visas, citizenship, asylum and country profiles. Plan your exit with confidence.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-16 bg-background">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}