import { useState } from "react";
import maleNurseAvatar from "../assets/caregiver-male-nurse.jpg";
import femaleNurseAvatar from "../assets/caregiver-female-nurse.png";

function CaregiverAvatarImage({ caregiver, name, className }) {
    const [useFallback, setUseFallback] = useState(false);
    const [fallbackFailed, setFallbackFailed] = useState(false);

    const fallbackImage = caregiver?.gender === "female"
        ? femaleNurseAvatar
        : maleNurseAvatar;
    const imageSource = useFallback || !caregiver?.profileImage
        ? fallbackImage
        : caregiver.profileImage;

    const handleImageError = () => {
        if (!useFallback && caregiver?.profileImage) {
            setUseFallback(true);
        } else {
            setFallbackFailed(true);
        }
    };

    return (
        <div className={`caregiver-avatar ${className}`.trim()}>
            {!fallbackFailed && (
                <img
                    src={imageSource}
                    alt={`${name}'s profile`}
                    onError={handleImageError}
                />
            )}
            <span aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
        </div>
    );
}

function CaregiverAvatar({ caregiver, name, className = "" }) {
    const imageKey = `${caregiver?.profileImage || "fallback"}-${caregiver?.gender || "other"}`;

    return (
        <CaregiverAvatarImage
            key={imageKey}
            caregiver={caregiver}
            name={name}
            className={className}
        />
    );
}

export default CaregiverAvatar;
