"use client"
import { useEffect } from 'react';
import AOS from 'aos';

interface Props {
  children: React.ReactNode;
}

export default function AOSWrapper({ children }: Props) {
    useEffect(() => {
        AOS.init({
            duration: 1500,
            once: true,
        });
    }, []);
    return children;
}