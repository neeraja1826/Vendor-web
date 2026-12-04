import {
  useState,
} from "react";

import {
  useBranding,
} from "../../context/BrandingContext";


export default function AumvedaLogo({
  className = "",
  alt,
}) {
  const {
    branding,
  } = useBranding();

  const [failedLogoUrl, setFailedLogoUrl] =
    useState(null);
  const logoUrl = branding.logo_url
    ? `${branding.logo_url}${branding.logo_url.includes("?") ? "&" : "?"}v=${branding.branding_version || 1}`
    : "";

  if (
    !logoUrl ||
    failedLogoUrl === logoUrl
  ) {
    return (
      <span
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily:
            "Georgia, 'Times New Roman', serif",
          fontWeight: 600,
          color: "#381f12",
        }}
      >
        {branding.site_name}
      </span>
    );
  }


  return (
    <img
      src={logoUrl}
      alt={
        alt ||
        branding.site_name ||
        "AUMVEDA"
      }
      className={className}
      onError={() =>
        setFailedLogoUrl(logoUrl)
      }
    />
  );
}