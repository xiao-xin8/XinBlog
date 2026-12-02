import { Box, Typography, Paper, Stack, TextField, ToggleButtonGroup, ToggleButton, Slider, alpha, Switch, FormControlLabel, Collapse } from '@mui/material';
import type { PaginationMode } from '@/types';
import { ImageField } from '../ImageField';
import { ColorPicker } from '@/components/Common/ColorPicker';
import type { AppearanceEditor } from '../useAppearanceEditor';

export function BasicPanel({ editor }: { editor: AppearanceEditor }) {
  const {
    siteName,
    setSiteName,
    author,
    setAuthor,
    shareDescription,
    setShareDescription,
    shareImage,
    setShareImage,
    footerText,
    setFooterText,
    paginationMode,
    setPaginationMode,
    pageSize,
    setPageSize,
    pwaThemeColor,
    setPwaThemeColor,
    logo,
    setLogo,
    favicon,
    setFavicon,
    backgroundImage,
    setBackgroundImage,
    backgroundOpacity,
    setBackgroundOpacity,
    backgroundBlur,
    setBackgroundBlur,
    MAX_SHARE_IMAGE_SIZE,
    MAX_ICON_SIZE,
    MAX_BACKGROUND_SIZE,
    isMobileAdmin,
    handleImageUpload,
    icpBeian,
    setIcpBeian,
    policeBeian,
    setPoliceBeian,
    // ===== 新增：打赏相关 =====
    reward,
    setReward,
  } = editor;

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, sm: 3 },
        borderRadius: 1,
        overflow: 'hidden',
        boxShadow: (theme) =>
          theme.palette.mode === 'light'
            ? `0 4px 20px ${alpha(theme.palette.primary.main, 0.08)}`
            : `0 4px 20px ${alpha(theme.palette.common.black, 0.25)}`,
      }}
    >
      <Stack spacing={3}>
        <TextField
          label="站点名称（站点标题 / 侧边栏 Logo 文字）"
          value={siteName}
          onChange={(e) => setSiteName(e.target.value)}
          fullWidth
        />
        <TextField label="作者名" value={author} onChange={(e) => setAuthor(e.target.value)} fullWidth />
        <TextField
          label="站点分享描述"
          value={shareDescription}
          onChange={(e) => setShareDescription(e.target.value)}
          fullWidth
          multiline
          rows={2}
          placeholder="分享站点时显示的卡片描述文本"
        />
        <ImageField
          label="分享图片"
          value={shareImage}
          onChange={setShareImage}
          maxSize={MAX_SHARE_IMAGE_SIZE}
          acceptUrl
          isMobileAdmin={isMobileAdmin}
          onUpload={handleImageUpload}
          hint="建议 1200×630，压缩到 100KB 以内，也可引用自定义 URL"
        />
        <TextField
          label="页脚自定义文本"
          value={footerText}
          onChange={(e) => setFooterText(e.target.value)}
          fullWidth
          multiline
          rows={2}
          placeholder="显示在版权声明上方的自定义文字"
        />
        <TextField
          label="ICP 备案号"
          value={icpBeian}
          onChange={(e) => setIcpBeian(e.target.value)}
          fullWidth
          placeholder="例如：京ICP备12345678号-1"
        />
        <TextField
          label="公安联网备案号"
          value={policeBeian}
          onChange={(e) => setPoliceBeian(e.target.value)}
          fullWidth
          placeholder="例如：京公网安备 11010802012345号"
        />
        <ColorPicker
          label="安装应用主题色"
          value={pwaThemeColor}
          onChange={setPwaThemeColor}
        />
        <Box>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
            首页文章分页方式
          </Typography>
          <ToggleButtonGroup
            value={paginationMode}
            exclusive
            onChange={(_, value) => value && setPaginationMode(value as PaginationMode)}
            size="small"
          >
            <ToggleButton value="load-more">加载更多</ToggleButton>
            <ToggleButton value="page-number">上一页 / 下一页</ToggleButton>
          </ToggleButtonGroup>
        </Box>
        <Box>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
            每页文章数量 {pageSize} 篇
          </Typography>
          <Slider
            value={pageSize}
            onChange={(_, value) => setPageSize(value as number)}
            min={3}
            max={30}
            step={1}
            marks={[
              { value: 3, label: '3' },
              { value: 6, label: '6' },
              { value: 9, label: '9' },
              { value: 12, label: '12' },
              { value: 18, label: '18' },
              { value: 24, label: '24' },
              { value: 30, label: '30' },
            ]}
            valueLabelDisplay="auto"
          />
        </Box>
        <ImageField
          label="Logo（侧边栏左上角）"
          value={logo}
          onChange={setLogo}
          maxSize={MAX_ICON_SIZE}
          acceptUrl
          isMobileAdmin={isMobileAdmin}
          onUpload={handleImageUpload}
          hint="建议 40×40，压缩到 100KB 以内，也可引用自定义 URL"
          showSizeSelect={false}
        />
        <ImageField
          label="Favicon（标签页图标）"
          value={favicon}
          onChange={setFavicon}
          maxSize={MAX_ICON_SIZE}
          acceptUrl
          isMobileAdmin={isMobileAdmin}
          onUpload={handleImageUpload}
          hint="建议 32×32，压缩到 100KB 以内，也可引用自定义 URL"
          showSizeSelect={false}
        />
        <ImageField
          label="全局背景图片"
          value={backgroundImage}
          onChange={setBackgroundImage}
          maxSize={MAX_BACKGROUND_SIZE}
          acceptUrl
          isMobileAdmin={isMobileAdmin}
          onUpload={handleImageUpload}
          hint="允许压缩到 600KB 以内，也可引用自定义 URL"
        />
        <Box>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
            背景透明度 {Math.round(backgroundOpacity * 100)}%
          </Typography>
          <Slider
            value={backgroundOpacity}
            onChange={(_, value) => setBackgroundOpacity(value as number)}
            min={0}
            max={1}
            step={0.05}
            marks={[
              { value: 0, label: '0%' },
              { value: 0.5, label: '50%' },
              { value: 1, label: '100%' },
            ]}
            valueLabelDisplay="auto"
          />
        </Box>
        <Box>
          <Typography variant="body2" sx={{ mb: 1, fontWeight: 500 }}>
            磨砂模糊 {backgroundBlur}px
          </Typography>
          <Slider
            value={backgroundBlur}
            onChange={(_, value) => setBackgroundBlur(value as number)}
            min={0}
            max={20}
            step={1}
            marks={[
              { value: 0, label: '0' },
              { value: 10, label: '10' },
              { value: 20, label: '20' },
            ]}
            valueLabelDisplay="auto"
          />
        </Box>

        {/* 文章打赏（赞赏）配置 */}
        <Box sx={{ pt: 2, borderTop: (t) => `1px solid ${alpha(t.palette.divider, 0.6)}` }}>
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 2 }}>
            文章打赏（赞赏）
          </Typography>

          <FormControlLabel
            control={
              <Switch
                checked={reward?.enabled ?? false}
                onChange={(e) => setReward({ ...reward, enabled: e.target.checked })}
              />
            }
            label="在文章页显示打赏按钮"
          />

          <Collapse in={!!reward?.enabled} timeout={300} unmountOnExit>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <TextField
                label="弹窗标题"
                value={reward?.title || ''}
                onChange={(e) => setReward({ ...reward, title: e.target.value })}
                fullWidth
                placeholder="默认：感谢支持"
              />
              <TextField
                label="底部提示文案"
                value={reward?.tip || ''}
                onChange={(e) => setReward({ ...reward, tip: e.target.value })}
                fullWidth
                placeholder="默认：扫码赞赏作者"
              />
              <ImageField
                label="支付宝收款码"
                value={reward?.alipayQr || ''}
                onChange={(v) => setReward({ ...reward, alipayQr: v })}
                maxSize={MAX_ICON_SIZE}
                acceptUrl
                isMobileAdmin={isMobileAdmin}
                onUpload={handleImageUpload}
                hint="建议 400×400 正方形，压缩到 200KB 以内，也可引用自定义 URL"
                showSizeSelect={false}
              />
              <ImageField
                label="微信收款码"
                value={reward?.wechatQr || ''}
                onChange={(v) => setReward({ ...reward, wechatQr: v })}
                maxSize={MAX_ICON_SIZE}
                acceptUrl
                isMobileAdmin={isMobileAdmin}
                onUpload={handleImageUpload}
                hint="建议 400×400 正方形，压缩到 200KB 以内，也可引用自定义 URL"
                showSizeSelect={false}
              />
            </Stack>
          </Collapse>
        </Box>
      </Stack>
    </Paper>
  );
}
