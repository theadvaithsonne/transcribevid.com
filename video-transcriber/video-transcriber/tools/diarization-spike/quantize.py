"""Dynamic int8 quantisation of an embedding model (weights int8, activations float), to see how much the download shrinks.
    python quantize.py work/dl/campplus_en.onnx work/dl/campplus_en.int8.onnx
Conv layers are quantised too (QInt8 for MatMul/Gemm/Conv); for the 'x'/'feats' conv nets ORT's dynamic quantiser may not
support Conv, so also try static-free weight-only fallback (op_types_to_quantize) and report what worked."""
import sys, os
from onnxruntime.quantization import quantize_dynamic, QuantType
src, dst = sys.argv[1], sys.argv[2]
ops = sys.argv[3].split(",") if len(sys.argv) > 3 else None
kw = dict(weight_type=QuantType.QUInt8)
if ops: kw["op_types_to_quantize"] = ops
quantize_dynamic(src, dst, **kw)
print(os.path.getsize(src), "->", os.path.getsize(dst))
