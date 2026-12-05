import { z } from 'zod';
export const blogPostSchema = z.object({
  id: z.string(),
  slug: z.string().min(1),
  title: z.string(),
  excerpt: z.string(),
  content: z.string(),
  author: z.string().optional(),
  publishedAt: z.string(),
  updatedAt: z.string().optional(),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  featuredImage: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  published: z.boolean(),
  status: z.enum(['published', 'scheduled', 'draft']).optional()
});
export const schemas = {
  blog: z.array(z.object({
    "id": z.string(),
    "slug": z.string(),
    "title": z.string(),
    "excerpt": z.string(),
    "author": z.string(),
    "publishedAt": z.string(),
    "category": z.string(),
    "tags": z.array(z.string()),
    "published": z.boolean(),
    "status": z.string(),
    "seoTitle": z.string(),
    "seoDescription": z.string(),
    "content": z.string()
  })),
  home: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string().optional()
    }),
    "channels": z.object({
      "heading": z.string(),
      "rotating_words": z.array(z.string()),
      "items": z.array(z.object({
        "id": z.string(),
        "label": z.string()
      }))
    }),
    "targeting": z.object({
      "eyebrow": z.string(),
      "headline_number": z.string(),
      "headline_suffix": z.string(),
      "subhead": z.string(),
      "cta": z.string(),
      "groups": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "count": z.string(),
        "description": z.string(),
        "examples": z.array(z.string())
      }))
    }),
    "platform": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "cta": z.string(),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      }))
    }),
    "capabilities": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "news": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "cta": z.string()
    }),
    "cta_band": z.object({
      "heading": z.string(),
      "body": z.string(),
      "cta": z.string()
    })
  }),
  wavnetwork: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    }),
    "intro": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body1": z.string(),
      "body2": z.string()
    }),
    "capabilities": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "environments": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "heading": z.string(),
        "body": z.string(),
        "stat": z.string(),
        "stat_label": z.string()
      }))
    }),
    "how_it_works": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "steps": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "cta_band": z.object({
      "heading": z.string(),
      "body": z.string(),
      "cta": z.string()
    })
  }),
  advertisers: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    }),
    "value_props": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "formats": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "duration": z.string(),
        "body": z.string()
      }))
    }),
    "audiences": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "heading": z.string(),
        "body": z.string(),
        "tags": z.array(z.string())
      }))
    }),
    "process": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "steps": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "cta_band": z.object({
      "heading": z.string(),
      "body": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    })
  }),
  our_story: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string()
    }),
    "origin": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body1": z.string(),
      "body2": z.string(),
      "body3": z.string()
    }),
    "mission": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string()
    }),
    "values": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "timeline": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "year": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "cta_band": z.object({
      "heading": z.string(),
      "body": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    })
  }),
  wavhub_records: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    }),
    "intro": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body1": z.string(),
      "body2": z.string(),
      "body3": z.string()
    }),
    "pillars": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "why": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "body": z.string()
    }),
    "genres": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "label": z.string()
      }))
    }),
    "submit": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "steps": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "cta_band": z.object({
      "heading": z.string(),
      "body": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    })
  }),
  contact: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subheadline": z.string()
    }),
    "form": z.object({
      "heading": z.string(),
      "subheading": z.string(),
      "namePlaceholder": z.string(),
      "emailPlaceholder": z.string(),
      "designationPlaceholder": z.string(),
      "companyPlaceholder": z.string(),
      "campaignPlaceholder": z.string(),
      "subjectOptions": z.array(z.string()),
      "messagePlaceholder": z.string(),
      "submitLabel": z.string()
    }),
    "contact_details": z.object({
      "heading": z.string(),
      "email_label": z.string(),
      "email": z.string(),
      "social_heading": z.string()
    }),
    "offices": z.object({
      "heading": z.string(),
      "locations": z.array(z.object({
        "id": z.string(),
        "city": z.string(),
        "description": z.string()
      }))
    })
  }),
  schedule: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subheadline": z.string()
    }),
    "intro": z.object({
      "heading": z.string(),
      "points": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "body": z.string()
      }))
    }),
    "meeting_types": z.object({
      "heading": z.string(),
      "options": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "duration": z.string(),
        "description": z.string()
      }))
    }),
    "form": z.object({
      "heading": z.string(),
      "subheading": z.string(),
      "namePlaceholder": z.string(),
      "emailPlaceholder": z.string(),
      "companyPlaceholder": z.string(),
      "timezoneLabel": z.string(),
      "preferredTimePlaceholder": z.string(),
      "messagePlaceholder": z.string(),
      "submitLabel": z.string()
    }),
    "cta": z.object({
      "heading": z.string(),
      "body": z.string(),
      "email": z.string(),
      "linkLabel": z.string()
    })
  }),
  wavcom: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    }),
    "intro": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body1": z.string(),
      "body2": z.string()
    }),
    "capabilities": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "why": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      })),
      "body": z.string()
    }),
    "how_it_works": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "steps": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "integration": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "cta": z.string()
    }),
    "cta": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "body": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    })
  }),
  blogs_and_insights: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string()
    }),
    "featured": z.object({
      "tag": z.string(),
      "date": z.string(),
      "read_time": z.string(),
      "headline": z.string(),
      "body": z.string(),
      "cta": z.string()
    }),
    "filters": z.array(z.object({
      "id": z.string(),
      "label": z.string(),
      "value": z.string()
    })),
    "articles": z.array(z.object({
      "id": z.string(),
      "tag": z.string(),
      "date": z.string(),
      "read_time": z.string(),
      "headline": z.string(),
      "excerpt": z.string()
    })),
    "newsletter": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "placeholder": z.string(),
      "cta": z.string()
    }),
    "cta": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "body": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    })
  }),
  wavtpas: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subhead": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    }),
    "intro": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body1": z.string(),
      "body2": z.string()
    }),
    "capabilities": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "who_uses": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "items": z.array(z.object({
        "id": z.string(),
        "heading": z.string(),
        "body": z.string(),
        "icon": z.string()
      }))
    }),
    "how_it_works": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "steps": z.array(z.object({
        "id": z.string(),
        "number": z.string(),
        "heading": z.string(),
        "body": z.string()
      }))
    }),
    "platform_stack": z.object({
      "eyebrow": z.string(),
      "heading": z.string(),
      "body": z.string(),
      "cta_merlaud": z.string(),
      "cta_aos": z.string()
    }),
    "cta_band": z.object({
      "heading": z.string(),
      "body": z.string(),
      "cta": z.string()
    })
  }),
  resources: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "subheadline": z.string()
    }),
    "case_studies": z.array(z.object({
      "id": z.string(),
      "category": z.string(),
      "headline": z.string(),
      "summary": z.string(),
      "results": z.array(z.object({
        "id": z.string(),
        "metric": z.string(),
        "label": z.string()
      })),
      "tags": z.array(z.string()),
      "featured": z.boolean()
    })),
    "resources": z.array(z.object({
      "id": z.string(),
      "type": z.string(),
      "title": z.string(),
      "description": z.string(),
      "cta": z.string()
    })),
    "cta": z.object({
      "headline": z.string(),
      "subheadline": z.string(),
      "primary_label": z.string(),
      "secondary_label": z.string()
    })
  }),
  wavmerlaud: z.object({
    "hero": z.object({
      "eyebrow": z.string(),
      "headline": z.string(),
      "coming_soon_label": z.string(),
      "body": z.string(),
      "cta_primary": z.string(),
      "cta_secondary": z.string()
    })
  }),
  pages: {
    blog: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string()
      })
    }),
    privacy: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "lastUpdated": z.string()
      }),
      "footer": z.object({
        "backLabel": z.string()
      })
    }),
    unsubscribe: z.object({
      "hero": z.object({
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "states": z.object({
        "loading": z.string(),
        "success_headline": z.string(),
        "success_body": z.string(),
        "already_headline": z.string(),
        "already_body": z.string(),
        "error_headline": z.string(),
        "error_body": z.string(),
        "missing_headline": z.string(),
        "missing_body": z.string()
      }),
      "cta": z.object({
        "backLabel": z.string()
      })
    }),
    admin_reset_password: z.object({
      "headline": z.string(),
      "passwordLabel": z.string(),
      "confirmLabel": z.string(),
      "submitLabel": z.string(),
      "successHeadline": z.string(),
      "successBody": z.string(),
      "signInLabel": z.string(),
      "portalLabel": z.string()
    }),
    admin_dashboard: z.object({
      "nav": z.object({
        "overview": z.string(),
        "posts": z.string(),
        "subscribers": z.string(),
        "campaigns": z.string(),
        "signOut": z.string()
      }),
      "overview": z.object({
        "headline": z.string(),
        "totalPosts": z.string(),
        "totalSubscribers": z.string(),
        "totalCampaigns": z.string()
      }),
      "posts": z.object({
        "headline": z.string(),
        "newPost": z.string(),
        "editLabel": z.string(),
        "deleteLabel": z.string(),
        "publishLabel": z.string(),
        "unpublishLabel": z.string(),
        "emptyState": z.string()
      }),
      "subscribers": z.object({
        "headline": z.string(),
        "exportLabel": z.string(),
        "emptyState": z.string()
      }),
      "campaigns": z.object({
        "headline": z.string(),
        "sendLabel": z.string(),
        "emptyState": z.string()
      })
    }),
    partners: z.object({
      "partnerTypes": z.array(z.object({
        "title": z.string(),
        "description": z.string(),
        "benefits": z.array(z.string()),
        "id": z.string()
      })),
      "whyPartner": z.array(z.object({
        "stat": z.string(),
        "label": z.string(),
        "detail": z.string(),
        "id": z.string()
      })),
      "integrationCapabilities": z.array(z.string())
    }),
    about: z.object({
      "hero": z.object({
        "badge": z.string(),
        "heading": z.string(),
        "tagline": z.string(),
        "description": z.string()
      }),
      "business": z.object({
        "name": z.string(),
        "founded": z.string(),
        "email": z.string(),
        "website": z.string(),
        "addressStreet": z.string(),
        "addressCity": z.string(),
        "addressRegion": z.string(),
        "addressPostal": z.string(),
        "addressCountry": z.string(),
        "hours": z.array(z.object({
          "id": z.string(),
          "days": z.string(),
          "hours": z.string()
        })),
        "markets": z.array(z.object({
          "id": z.string(),
          "label": z.string()
        }))
      }),
      "categories": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "primary": z.boolean()
      })),
      "products": z.array(z.object({
        "id": z.string(),
        "name": z.string(),
        "category": z.string(),
        "description": z.string(),
        "url": z.string(),
        "external": z.boolean()
      })),
      "directoryNote": z.string(),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string()
      })
    }),
    home: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subhead": z.string(),
        "cta_primary": z.string(),
        "cta_secondary": z.string()
      }),
      "dayparts": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "inventory_eyebrow": z.string(),
        "inventory_heading": z.string(),
        "inventory_body": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "time": z.string(),
          "label": z.string(),
          "context": z.string(),
          "body": z.string()
        }))
      }),
      "channels": z.object({
        "heading": z.string(),
        "rotating_words": z.array(z.string()),
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string()
        }))
      }),
      "platform": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "cta": z.string(),
        "tabs": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "heading": z.string(),
          "body": z.string()
        }))
      }),
      "capabilities": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "heading": z.string(),
          "body": z.string()
        }))
      }),
      "news": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "body": z.string(),
        "cta": z.string()
      }),
      "cta_band": z.object({
        "heading": z.string(),
        "body": z.string(),
        "cta": z.string()
      })
    }),
    advertisers: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subhead": z.string(),
        "cta_primary": z.string(),
        "cta_secondary": z.string()
      }),
      "value_props": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "body": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "heading": z.string(),
          "body": z.string()
        }))
      }),
      "formats": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "heading": z.string(),
          "body": z.string()
        }))
      }),
      "targeting": z.object({
        "eyebrow": z.string(),
        "headline_number": z.string(),
        "headline_suffix": z.string(),
        "subhead": z.string(),
        "cta": z.string(),
        "groups": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "count": z.string()
        }))
      }),
      "agency": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subhead": z.string(),
        "steps": z.array(z.object({
          "id": z.string(),
          "number": z.string(),
          "heading": z.string(),
          "body": z.string()
        }))
      }),
      "how_to_buy": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "options": z.array(z.object({
          "id": z.string(),
          "audience": z.string(),
          "heading": z.string(),
          "body": z.string()
        })),
        "steps": z.array(z.object({
          "id": z.string(),
          "step": z.string(),
          "heading": z.string(),
          "body": z.string()
        }))
      }),
      "targeting_specs": z.object({
        "targeting_eyebrow": z.string(),
        "targeting_heading": z.string(),
        "targeting_chips": z.array(z.object({
          "id": z.string(),
          "label": z.string()
        })),
        "specs_eyebrow": z.string(),
        "specs_heading": z.string(),
        "specs_rows": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "value": z.string()
        }))
      }),
      "faq": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "question": z.string(),
          "answer": z.string()
        }))
      }),
      "cta_band": z.object({
        "heading": z.string(),
        "body": z.string(),
        "cta_primary": z.string(),
        "cta_secondary": z.string()
      })
    }),
    contact: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "headline": z.string(),
        "subheadline": z.string()
      }),
      "form": z.object({
        "heading": z.string(),
        "subheading": z.string(),
        "namePlaceholder": z.string(),
        "emailPlaceholder": z.string(),
        "designationPlaceholder": z.string(),
        "companyPlaceholder": z.string(),
        "campaignPlaceholder": z.string(),
        "subjectOptions": z.array(z.string()),
        "messagePlaceholder": z.string(),
        "submitLabel": z.string()
      }),
      "brief": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "body": z.string(),
        "workEmailPlaceholder": z.string(),
        "agencyPlaceholder": z.string(),
        "brandPlaceholder": z.string(),
        "budgetOptions": z.array(z.string()),
        "flightDatesPlaceholder": z.string(),
        "environments": z.array(z.object({
          "id": z.string(),
          "label": z.string()
        })),
        "objectivePlaceholder": z.string(),
        "submitLabel": z.string()
      }),
      "contact_details": z.object({
        "heading": z.string(),
        "email_label": z.string(),
        "email": z.string(),
        "social_heading": z.string()
      }),
      "offices": z.object({
        "heading": z.string(),
        "locations": z.array(z.object({
          "id": z.string(),
          "city": z.string(),
          "description": z.string()
        }))
      })
    }),
    press: z.object({
      "hero": z.object({
        "badge": z.string(),
        "heading": z.string(),
        "headingGold": z.string(),
        "body": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string()
      }),
      "news": z.object({
        "sectionLabel": z.string(),
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "date": z.string(),
          "category": z.string(),
          "headline": z.string(),
          "summary": z.string(),
          "location": z.string(),
          "body": z.string(),
          "quote": z.string(),
          "quoteAttribution": z.string(),
          "sourceUrl": z.string(),
          "sourceLabel": z.string()
        }))
      }),
      "contact": z.object({
        "heading": z.string(),
        "body": z.string(),
        "email": z.string(),
        "ctaSecondary": z.string(),
        "links": z.array(z.object({
          "id": z.string(),
          "label": z.string(),
          "href": z.string()
        }))
      })
    })
  }
};
export type Schemas = typeof schemas;