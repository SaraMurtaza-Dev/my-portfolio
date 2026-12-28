import { ImageResponse } from 'next/og';
import { portfolioData } from '@/data/portfolio';


export const alt = `${portfolioData.profile.name} — ${portfolioData.profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  const { profile } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#18181B',
          padding: '80px',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Subtle radial ambient glow */}
        <div
          style={{
            position: 'absolute',
            top: '-150px',
            right: '-150px',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(249, 166, 108, 0.35) 0%, rgba(241, 122, 126, 0.2) 35%, rgba(74, 97, 99, 0) 70%)',
          }}
        />

        {/* Top bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: '#F9A66C',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: '800',
                fontSize: '26px',
                color: '#18181B',
              }}
            >
              S
            </div>
            <span
              style={{
                fontSize: '24px',
                fontWeight: '700',
                color: '#FFFFFF',
                letterSpacing: '-0.5px',
              }}
            >
              {profile.name}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                backgroundColor: '#FFC94B',
              }}
            />
            <span
              style={{
                fontSize: '16px',
                color: '#E4E4E7',
                fontWeight: '500',
              }}
            >
              Available for AI Projects
            </span>
          </div>
        </div>

        {/* Main headline and role */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            maxWidth: '920px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              alignSelf: 'flex-start',
              padding: '8px 18px',
              borderRadius: '9999px',
              backgroundColor: 'rgba(249, 166, 108, 0.15)',
              border: '1px solid rgba(249, 166, 108, 0.35)',
              color: '#F9A66C',
              fontSize: '18px',
              fontWeight: '600',
              letterSpacing: '0.5px',
            }}
          >
            {profile.role} · Agentic Architectures
          </div>

          <h1
            style={{
              fontSize: '56px',
              fontWeight: '800',
              color: '#FFFFFF',
              lineHeight: 1.15,
              letterSpacing: '-1.5px',
              margin: 0,
            }}
          >
            Engineering autonomous agents, workflows, and production AI applications.
          </h1>
        </div>

        {/* Bottom tags */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: '32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '12px',
            }}
          >
            {['LangGraph', 'FastAPI', 'Next.js', 'Enterprise RAG', 'Python'].map((tech) => (
              <span
                key={tech}
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: '#D4D4D8',
                  fontSize: '16px',
                  fontWeight: '500',
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <span
            style={{
              fontSize: '18px',
              color: '#F9A66C',
              fontWeight: '600',
            }}
          >
            saramurtaza.dev
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
