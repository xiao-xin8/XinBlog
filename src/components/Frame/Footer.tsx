import { Box, Typography, Container, alpha, Fade, Divider } from '@mui/material';
import { Link } from 'react-router-dom';
import { useSiteStore } from '@/stores/siteStore';
import { resolveSpacingConfig } from '@/utils/spacingConfig';
import { APP_VERSION, SITE_NAME, SITE_HOMEPAGE_URL } from '@/config';

/** 公安备案图标（已自托管于 public/，避免热链政府站点失效） */
const POLICE_BEIAN_ICON = '/gongan.png';

export function Footer() {
  const { config } = useSiteStore();
  const spacing = resolveSpacingConfig(config.spacing);

  // 从公安备案号里抽纯数字，拼官方跳转链接；编号不完整时不渲染成链接，避免跳到空查询页
  const policeCode = (config.policeBeian || '').replace(/\D/g, '');
  const policeHref = policeCode.length >= 10
    ? `https://beian.mps.gov.cn/#/query/webSearch?code=${policeCode}`
    : undefined;

  return (
    <Fade in timeout={400}>
      <Box
        component="footer"
        sx={{
          py: { xs: `${spacing.footerPaddingY.mobile}px`, md: `${spacing.footerPaddingY.desktop}px` },
          mt: 'auto',
          borderTop: '1px solid',
          borderColor: 'divider',
          backgroundColor: (theme) =>
            theme.palette.mode === 'light'
              ? alpha(theme.palette.primary.main, 0.02)
              : alpha(theme.palette.common.black, 0.2),
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1,
              textAlign: 'center',
            }}
          >
            {config.footerText ? (
              <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'break-word', maxWidth: '100%' }}>
                {config.footerText}
              </Typography>
            ) : null}
            <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'break-word', maxWidth: '100%' }}>
              © {new Date().getFullYear()} {APP_VERSION} Powered by{' '}
              <Box
                component="a"
                href={SITE_HOMEPAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  color: (theme) => alpha(theme.palette.primary.main, 0.8),
                  textDecoration: 'none',
                  fontStyle: 'italic',
                  '&:hover': {
                    color: (theme) => theme.palette.primary.main,
                  },
                }}
              >
                {SITE_NAME}
              </Box>
            </Typography>

            {(config.icpBeian || config.policeBeian) ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: 1,
                }}
              >
                {config.icpBeian && (
                  <a
                    href="https://beian.miit.gov.cn/"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    {config.icpBeian}
                  </a>
                )}
                {config.policeBeian && (
                  <a
                    href={policeHref}
                    target={policeHref ? '_blank' : undefined}
                    rel={policeHref ? 'nofollow noopener noreferrer' : undefined}
                    style={{
                      color: 'inherit',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                    }}
                  >
                    <img
                      src={POLICE_BEIAN_ICON}
                      alt="公安备案"
                      style={{ width: 14, height: 14, verticalAlign: 'middle', marginRight: 4 }}
                    />
                    {config.policeBeian}
                  </a>
                )}
              </Typography>
            ) : null}

            <Divider sx={{ width: '100%', my: 1, opacity: 0.5 }} />
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: `${spacing.footerLinkGap.mobile}px`, md: `${spacing.footerLinkGap.desktop}px` },
                flexWrap: 'wrap',
              }}
            >
              <Typography
                component={Link}
                to="/agreement"
                variant="caption"
                sx={{
                  color: (theme) => alpha(theme.palette.primary.main, 0.7),
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  '&:hover': {
                    color: (theme) => theme.palette.primary.main,
                    textDecoration: 'underline',
                  },
                }}
              >
                用户协议
              </Typography>
              <Typography
                component={Link}
                to="/privacy"
                variant="caption"
                sx={{
                  color: (theme) => alpha(theme.palette.primary.main, 0.7),
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                  '&:hover': {
                    color: (theme) => theme.palette.primary.main,
                    textDecoration: 'underline',
                  },
                }}
              >
                隐私政策
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Fade>
  );
}
