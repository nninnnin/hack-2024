import * as Dialog from "@radix-ui/react-dialog";
import React from "react";

const DialogComponent = () => {};

DialogComponent.Root = Dialog.Root;

DialogComponent.Trigger = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <Dialog.Trigger className="DialogTrigger" onClick={onClick}>
    {children}
  </Dialog.Trigger>
);

DialogComponent.Overlay = () => <Dialog.Overlay className="DialogOverlay" />;

DialogComponent.Content = ({ children }: { children: React.ReactNode }) => (
  <Dialog.Content className="DialogContent">{children}</Dialog.Content>
);

DialogComponent.Title = ({ children }: { children: React.ReactNode }) => (
  <Dialog.Title className="DialogTitle">{children}</Dialog.Title>
);

DialogComponent.Description = ({ children }: { children: React.ReactNode }) => (
  <Dialog.Description className="DialogDescription">
    {children}
  </Dialog.Description>
);

DialogComponent.Examples = ({
  examples,
}: {
  examples: { name: string; url: string }[];
}) => (
  <div>
    {examples.map((example, index) => (
      <div key={index} className="text-[15px] underline">
        <a href={example.url} target="_blank" rel="noreferrer">
          {example.name} (링크)
        </a>
      </div>
    ))}
  </div>
);

export default DialogComponent;
