interface Props{
    children:React.ReactNode;
}

// Calls always use the dark palette, whatever the app theme, so video stays the focus.
const Layout = ({children}:Props) => {
    return(
        <div className="dark min-h-svh bg-background text-foreground">
            {children}
        </div>
    )
}

export default Layout;
