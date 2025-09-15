import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
	{ href: "/", label: "Home" },
	{ href: "/about", label: "About" },
	{ href: "/work", label: "Work" },
	{ href: "/projects", label: "Projects" },
	{ href: "/blog", label: "Blog" },
	{ href: "/contact", label: "Contact" },
];

export function Navigation() {
	const [location] = useLocation();
	const { theme, setTheme } = useTheme();
	const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 0);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<nav
			className={cn(
				"fixed top-0 left-0 right-0 z-50 transition-all duration-300",
				isScrolled
					? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
					: "bg-transparent"
			)}
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-16">
					<Link
						href="/"
						className="flex items-center space-x-2"
						data-testid="nav-home-link"
					>
						<img
							src="/assets/logo.png"
							alt="Logo"
							className="w-8 h-8 rounded-full object-cover"
						/>
						<span className="text-lg font-semibold">Sachin Dharankar</span>
					</Link>

					<div className="hidden md:flex items-center space-x-8">
						{navItems.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className={cn(
									"transition-colors hover:text-primary",
									location === item.href
										? "text-primary"
										: "text-foreground"
								)}
								data-testid={`nav-${item.label.toLowerCase()}-link`}
							>
								{item.label}
							</Link>
						))}
					</div>

					<div className="flex items-center space-x-4">
						<Button
							variant="ghost"
							size="icon"
							onClick={() =>
								setTheme(theme === "light" ? "dark" : "light")
							}
							data-testid="theme-toggle"
						>
							{theme === "light" ? (
								<Moon className="h-5 w-5" />
							) : (
								<Sun className="h-5 w-5" />
							)}
							<span className="sr-only">Toggle theme</span>
						</Button>

						<Button
							variant="ghost"
							size="icon"
							className="md:hidden"
							onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
							data-testid="mobile-menu-toggle"
						>
							{isMobileMenuOpen ? (
								<X className="h-5 w-5" />
							) : (
								<Menu className="h-5 w-5" />
							)}
						</Button>
					</div>
				</div>
			</div>

			{/* Mobile Menu */}
			{isMobileMenuOpen && (
				<div
					className="md:hidden bg-background border-t border-border"
					data-testid="mobile-menu"
				>
					<div className="px-4 py-2 space-y-2">
						{navItems.map((item) => (
							<Link
								key={item.href}
								href={item.href}
								className={cn(
									"block py-2 transition-colors hover:text-primary",
									location === item.href
										? "text-primary"
										: "text-foreground"
								)}
								onClick={() => setIsMobileMenuOpen(false)}
								data-testid={`mobile-nav-${item.label.toLowerCase()}-link`}
							>
								{item.label}
							</Link>
						))}
					</div>
				</div>
			)}
		</nav>
	);
}
