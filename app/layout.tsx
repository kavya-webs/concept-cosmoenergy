import type { Metadata } from 'next';
import './globals.css';
import { SmoothScroll } from '@/components/smooth-scroll';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
export const metadata: Metadata = {
 title: {default:'Cosmo Solor — Solar Solutions for Homes & Businesses',template:'%s | Cosmo Solor'},
 description:'Solar panel installation for homes, factories and commercial properties. Contact Cosmo Solor in Dubai for a consultation.',
 icons:{icon:'/assets/favicon.svg'}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body><SmoothScroll><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<Footer/></SmoothScroll></body></html>;
}
