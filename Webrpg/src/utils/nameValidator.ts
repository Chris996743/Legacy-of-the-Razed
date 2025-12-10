export const validateCharacterName = (name: string): string | null => {
    if (!name) return "Name is required.";
    if (name.length <= 3) return "Name must be longer than 3 characters.";
    if (name.length >= 20) return "Name must be shorter than 20 characters.";

    // No numbers or symbols (roughly: allow only letters and spaces)
    // ^[a-zA-Z\s]+$ 
    const letterRegex = /^[a-zA-Z\s]+$/;
    if (!letterRegex.test(name)) {
        return "Name must contain only letters and spaces (no numbers or symbols).";
    }

    // Basic Refusal set for "profanity/sexual terms" (Mock implementation)
    // In a real app, this would use a robust library or API.
    const forbiddenTerms = [
        'admin', 'god', 'gm', 'mod', 'staff',
        'sex', 'fuck', 'shit', 'bitch', 'ass', 'cunt', 'dick', 'pussy', 'whore', 'slut', 'cock'
    ];

    const lowerName = name.toLowerCase();
    for (const term of forbiddenTerms) {
        if (lowerName.includes(term)) {
            return "Name contains forbidden content.";
        }
    }

    return null; // Valid
};
