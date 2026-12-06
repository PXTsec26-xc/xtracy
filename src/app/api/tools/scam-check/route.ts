import { NextRequest } from 'next/server';
import { createApiResponse } from '@/lib/server/apiResponse';
import { analyzeScamContent } from '@/lib/server/scamCheck';
import { enforceRateLimit, parseBoundedJsonBody } from '@/lib/server/securityUtils';

export async function POST(req: NextRequest) {
  const limited = enforceRateLimit(req, 'tools-scam-check', 40);
  if (limited) return limited;

  const { data: body, error } = await parseBoundedJsonBody<{ targetType?: any; content?: string; input?: string; privateMode?: boolean }>(req, 65536);
  if (error) return error;

  try {
    const rawContent = body?.content || body?.input || '';
    const content = typeof rawContent === 'string' ? rawContent.trim() : '';
    const targetType = body?.targetType || (content.startsWith('http://') || content.startsWith('https://') ? 'URL' : 'MESSAGE');
    const privateMode = body?.privateMode || false;

    if (!content) {
      return createApiResponse({
        error: { code: 'INVALID_INPUT', message: 'Target input cannot be empty or whitespace only.' },
        status: 400,
      });
    }

    const result = analyzeScamContent({ targetType, content, privateMode });

    if (!result.valid) {
      return createApiResponse({
        data: result,
        error: { code: 'REJECTED_TARGET', message: result.rejectionReason },
        status: 400,
      });
    }

    return createApiResponse({
      data: result,
      dataTrust: {
        status: 'LOCAL',
        sourceName: 'XTRACY Deterministic Scam Heuristic Engine v2.1',
        lastRefreshed: new Date().toISOString(),
      },
    });
  } catch (err) {
    return createApiResponse({
      error: { code: 'INTERNAL_ERROR', message: 'Failed to execute security analysis pipeline.' },
      status: 500,
    });
  }
}
