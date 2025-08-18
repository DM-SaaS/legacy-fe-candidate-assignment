export const formatTimestamp = (timestamp) => {
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    }).format(new Date(timestamp))
}

export const truncateAddress = (address, startChars = 6, endChars = 4) => {
    if (!address) return ""
    return `${address.slice(0, startChars)}...${address.slice(-endChars)}`
}
