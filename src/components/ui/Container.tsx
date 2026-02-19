interface ContainerProps {
  readonly children: React.ReactNode;
  readonly className?: string;
}

export function Container({ children, className = "" }: ContainerProps): React.JSX.Element {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
