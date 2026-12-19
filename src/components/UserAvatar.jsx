
import { useState } from "react";

export default function UserAvatar({ user }) {
    const [imageFailed, setImageFailed] = useState(false);

    const initial = user?.name?.trim()?.charAt(0)?.toUpperCase() || "U";

    if (!user?.picture || imageFailed) {
        return (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-purple-200 bg-purple-100 font-semibold text-purple-700">
                {initial}
            </div>
        );
    }

    return (
        <img
            src={user.picture}
            alt={`${user.name || "User"} profile`}
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
            className="h-10 w-10 shrink-0 rounded-full border border-purple-100 object-cover"
        />
    );
}
