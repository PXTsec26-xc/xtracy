import { NextRequest } from 'next/server';
import { createApiResponse } from '@/lib/server/apiResponse';
import { analyzePhishLensMessage } from '@/lib/server/textAnalyzer';
import { enforceRateLimit, parseBoundedJsonBody } from '@/lib/server/securityUtils';

export async function POST(req: NextRequest) {
  const limited = enforceRateLimit(req, 'tools-phishlens', 40);
  if (limited) return limited;

  const { data: body, error } = await parseBoundedJsonBody<{ content?: string; rawText?: string; text?: string }>(req, 65536);
  if (error) return error;

  try {
    const raw = body?.content || body?.rawText || body?.text || '';
    const content = typeof raw === 'string' ? raw.trim() : '';

    if (!content) {
      return createApiResponse({
        error: { code: 'BAD_REQUEST', message: 'Content string is required for PhishLens analysis.' },
        status: 400,
      });
    }

    const analysis = analyzePhishLensMessage(content);

    return createApiResponse({
      data: {
        riskScore: analysis.riskScore,
        riskLevel: analysis.verdict === 'Critical Risk Signals' || analysis.verdict === 'High Risk Signals' ? 'HIGH' : analysis.verdict === 'Moderate Risk Signals' ? 'MEDIUM' : 'LOW',
        verdict: analysis.verdict,
        analysisConfidence: analysis.analysisConfidence,
        detectedTactics: analysis.detectedTactics,
        factors: analysis.factors,
        beginnerExplanation: analysis.beginnerExplanation,
        whatToVerify: analysis.whatToVerify,
        analyzedAt: analysis.analyzedAt,
      },
      dataTrust: {
        status: 'LOCAL',
        sourceName: 'XTRACY PhishLens Social Engineering Analyzer v2.1',
        lastRefreshed: new Date().toISOString(),
      },
    });
  } catch (err) {
    return createApiResponse({
      error: { code: 'INTERNAL_ERROR', message: 'Failed to process PhishLens analysis.' },
      status: 500,
    });
  }
}
