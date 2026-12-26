module.exports = {
  "content": [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  "darkMode": "class",
  "theme": {
    "extend": {
      "colors": {
        "primary": "#A1000C",
        "on-primary": "#FFFFFF",
        "primary-container": "#C81E1E",
        "on-primary-container": "#FFDDD9",
        "secondary": "#006398",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#5BB8FE",
        "on-secondary-container": "#00476E",
        "tertiary": "#00508B",
        "on-tertiary": "#FFFFFF",
        "tertiary-container": "#0069B3",
        "on-tertiary-container": "#D7E6FF",
        "whatsapp": "#15803D",
        "on-whatsapp": "#FFFFFF",
        "error": "#BA1A1A",
        "on-error": "#FFFFFF",
        "error-container": "#FFDAD6",
        "on-error-container": "#93000A",
        "background": "#F7F9FB",
        "on-background": "#191C1E",
        "surface": "#F7F9FB",
        "surface-dim": "#D8DADC",
        "surface-bright": "#F7F9FB",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#F2F4F6",
        "surface-container": "#ECEEF0",
        "surface-container-high": "#E6E8EA",
        "surface-container-highest": "#E0E3E5",
        "on-surface": "#191C1E",
        "surface-variant": "#FFDAD6",
        "on-surface-variant": "#5C403C",
        "muted": "#444749",
        "outline": "#747779",
        "outline-variant": "#C4C7C9",
        "inverse-surface": "#2D3133",
        "inverse-on-surface": "#EFF1F3",
        "inverse-primary": "#FFB4AB"
      },
      "borderRadius": {
        "sm": "6px",
        "DEFAULT": "8px",
        "md": "12px",
        "lg": "16px",
        "full": "9999px"
      },
      "spacing": {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section": "48px",
        "page-margin": "24px"
      },
      "fontFamily": {
        "display": [
          "\"Fraunces\"",
          "sans-serif"
        ],
        "headline": [
          "\"Fraunces\"",
          "sans-serif"
        ],
        "title": [
          "\"Plus Jakarta Sans\"",
          "sans-serif"
        ],
        "body": [
          "\"Plus Jakarta Sans\"",
          "sans-serif"
        ],
        "label": [
          "\"Plus Jakarta Sans\"",
          "sans-serif"
        ],
        "mono": [
          "\"JetBrains Mono\"",
          "monospace"
        ]
      },
      "fontSize": {
        "display-lg": [
          "48px",
          {
            "lineHeight": "54px",
            "letterSpacing": "-0.75px",
            "fontWeight": "700"
          }
        ],
        "display-lg-mobile": [
          "32px",
          {
            "lineHeight": "38px",
            "letterSpacing": "-0.5px",
            "fontWeight": "700"
          }
        ],
        "headline-lg": [
          "36px",
          {
            "lineHeight": "44px",
            "letterSpacing": "-0.5px",
            "fontWeight": "600"
          }
        ],
        "headline-lg-mobile": [
          "28px",
          {
            "lineHeight": "34px",
            "letterSpacing": "-0.25px",
            "fontWeight": "600"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "30px",
            "letterSpacing": "-0.25px",
            "fontWeight": "600"
          }
        ],
        "title-lg": [
          "20px",
          {
            "lineHeight": "28px",
            "letterSpacing": "-0.15px",
            "fontWeight": "700"
          }
        ],
        "title-md": [
          "16px",
          {
            "lineHeight": "24px",
            "letterSpacing": "0px",
            "fontWeight": "600"
          }
        ],
        "body-lg": [
          "16px",
          {
            "lineHeight": "24px",
            "letterSpacing": "0px",
            "fontWeight": "400"
          }
        ],
        "body-md": [
          "14px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0px",
            "fontWeight": "400"
          }
        ],
        "label-lg": [
          "14px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0.1px",
            "fontWeight": "600"
          }
        ],
        "label-sm": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.25px",
            "fontWeight": "600"
          }
        ],
        "mono-sm": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.2px",
            "fontWeight": "500"
          }
        ]
      },
      "transitionDuration": {
        "state-change": "150ms",
        "surface-enter": "250ms"
      },
      "transitionDelay": {
        "state-change": "0ms",
        "surface-enter": "0ms"
      },
      "transitionTimingFunction": {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)"
      }
    }
  }
};
