export function cn (...classes) { return classes.filter(Boolean).join(' '); }

export function truncate (str, len=80) { return str && str.length > len ? str.slice(0, len) + '…' : str; }
